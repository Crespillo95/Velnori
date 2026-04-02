import {
  PaymentStatus,
  StripeEventProcessingStatus
} from "@prisma/client";
import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { getStripeSdk, getStripeWebhookSecret } from "@/lib/payments/provider";
import {
  confirmProjectPaymentStatus,
  findPaymentByProviderReference,
  markProjectPaymentStatus
} from "@/lib/payments/service";
import { prisma } from "@/lib/prisma";

function extractPaymentIdFromObject(object: Record<string, unknown>) {
  const metadata =
    object.metadata && typeof object.metadata === "object"
      ? (object.metadata as Record<string, string>)
      : null;

  return metadata?.paymentId ?? null;
}

async function processStripeEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object as Stripe.Checkout.Session;
      const payment = await findPaymentByProviderReference({
        paymentId: session.metadata?.paymentId ?? null,
        stripeSessionId: session.id,
        stripePaymentIntentId:
          typeof session.payment_intent === "string" ? session.payment_intent : null
      });

      if (!payment) {
        return {
          paymentId: null,
          projectId: null,
          status: StripeEventProcessingStatus.IGNORED
        };
      }

      await confirmProjectPaymentStatus({
        paymentId: payment.id,
        providerCheckoutId: session.id,
        providerPaymentId:
          typeof session.payment_intent === "string" ? session.payment_intent : null,
        stripeSessionId: session.id,
        stripePaymentIntentId:
          typeof session.payment_intent === "string" ? session.payment_intent : null
      });

      return {
        paymentId: payment.id,
        projectId: payment.projectId,
        status: StripeEventProcessingStatus.PROCESSED
      };
    }

    case "checkout.session.async_payment_failed":
    case "checkout.session.expired": {
      const session = event.data.object as Stripe.Checkout.Session;
      const payment = await findPaymentByProviderReference({
        paymentId: session.metadata?.paymentId ?? null,
        stripeSessionId: session.id
      });

      if (!payment) {
        return {
          paymentId: null,
          projectId: null,
          status: StripeEventProcessingStatus.IGNORED
        };
      }

      await markProjectPaymentStatus({
        paymentId: payment.id,
        status:
          event.type === "checkout.session.expired"
            ? PaymentStatus.EXPIRED
            : PaymentStatus.FAILED,
        errorMessage:
          event.type === "checkout.session.expired"
            ? "La sesion de Stripe ha expirado."
            : "Stripe no pudo completar el pago asincrono.",
        providerCheckoutId: session.id,
        stripeSessionId: session.id,
        stripePaymentIntentId:
          typeof session.payment_intent === "string" ? session.payment_intent : null
      });

      return {
        paymentId: payment.id,
        projectId: payment.projectId,
        status: StripeEventProcessingStatus.PROCESSED
      };
    }

    case "payment_intent.payment_failed":
    case "payment_intent.canceled": {
      const intent = event.data.object as Stripe.PaymentIntent;
      const payment = await findPaymentByProviderReference({
        paymentId: intent.metadata?.paymentId ?? null,
        stripePaymentIntentId: intent.id
      });

      if (!payment) {
        return {
          paymentId: null,
          projectId: null,
          status: StripeEventProcessingStatus.IGNORED
        };
      }

      await markProjectPaymentStatus({
        paymentId: payment.id,
        status:
          event.type === "payment_intent.canceled"
            ? PaymentStatus.CANCELED
            : PaymentStatus.FAILED,
        errorCode: intent.last_payment_error?.code ?? null,
        errorMessage: intent.last_payment_error?.message ?? null,
        providerPaymentId: intent.id,
        stripePaymentIntentId: intent.id
      });

      return {
        paymentId: payment.id,
        projectId: payment.projectId,
        status: StripeEventProcessingStatus.PROCESSED
      };
    }

    default: {
      const object =
        event.data.object && typeof event.data.object === "object"
          ? (event.data.object as unknown as Record<string, unknown>)
          : {};

      return {
        paymentId: extractPaymentIdFromObject(object),
        projectId: null,
        status: StripeEventProcessingStatus.IGNORED
      };
    }
  }
}

export async function POST(request: Request) {
  const stripe = getStripeSdk();
  const webhookSecret = getStripeWebhookSecret();

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: "Stripe no esta configurado en este entorno." },
      { status: 503 }
    );
  }

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Falta la firma de Stripe." }, { status: 400 });
  }

  const body = await request.text();

  try {
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    const existing = await prisma.stripeEvent.findUnique({
      where: {
        stripeEventId: event.id
      },
      select: {
        id: true,
        status: true
      }
    });

    if (existing?.status === StripeEventProcessingStatus.PROCESSED) {
      return NextResponse.json({ received: true, duplicate: true });
    }

    const eventLog =
      existing ??
      (await prisma.stripeEvent.create({
        data: {
          stripeEventId: event.id,
          type: event.type,
          apiVersion: event.api_version ?? null,
          livemode: event.livemode,
          payload: event as unknown as object
        },
        select: {
          id: true,
          status: true
        }
      }));

    try {
      const result = await processStripeEvent(event);

      await prisma.stripeEvent.update({
        where: { id: eventLog.id },
        data: {
          type: event.type,
          apiVersion: event.api_version ?? null,
          livemode: event.livemode,
          paymentId: result.paymentId,
          projectId: result.projectId,
          payload: event as unknown as object,
          status: result.status,
          processedAt: new Date(),
          errorMessage: null
        }
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error al procesar el webhook.";

      await prisma.stripeEvent.update({
        where: { id: eventLog.id },
        data: {
          status: StripeEventProcessingStatus.FAILED,
          errorMessage: message
        }
      });

      throw error;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Webhook invalido.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
