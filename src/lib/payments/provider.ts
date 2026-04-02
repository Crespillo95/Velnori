import Stripe from "stripe";
import { PaymentProvider } from "@prisma/client";

import { siteConfig } from "@/lib/constants/site";

export type PaymentCheckoutContext = {
  paymentId: string;
  clientId: string;
  projectId: string;
  phaseId: string;
  projectName: string;
  phaseTitle: string;
  concept: string;
  amountCents: number;
  currency: string;
  customerEmail: string;
  stripeCustomerId?: string | null;
  dueAt?: Date | null;
};

export type PaymentCheckoutResult = {
  provider: PaymentProvider;
  checkoutUrl: string;
  providerCheckoutId?: string | null;
  providerPaymentId?: string | null;
  stripeSessionId?: string | null;
  stripePaymentIntentId?: string | null;
  stripeCustomerId?: string | null;
  expiresAt?: Date | null;
};

type PaymentProviderAdapter = {
  createCheckout(context: PaymentCheckoutContext): Promise<PaymentCheckoutResult>;
  expireCheckout?(checkoutId: string): Promise<void>;
};

let stripeClient: Stripe | null = null;

function getBaseUrl() {
  const explicitUrl =
    process.env.APP_URL?.trim() ||
    process.env.SITE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim();

  return (explicitUrl || siteConfig.url).replace(/\/+$/, "");
}

function getStripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();

  if (!secretKey) {
    return null;
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey, {
      apiVersion: "2026-02-25.clover"
    });
  }

  return stripeClient;
}

function buildStripeCheckoutExpiry(dueAt?: Date | null) {
  if (!dueAt) {
    return undefined;
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  const dueAtSeconds = Math.floor(dueAt.getTime() / 1000);
  const maxStripeExpirySeconds = nowSeconds + 23 * 60 * 60;

  return Math.min(dueAtSeconds, maxStripeExpirySeconds);
}

class StripePaymentProvider implements PaymentProviderAdapter {
  async createCheckout(context: PaymentCheckoutContext): Promise<PaymentCheckoutResult> {
    const stripe = getStripeClient();

    if (!stripe) {
      throw new Error("Stripe no esta configurado.");
    }

    const baseUrl = getBaseUrl();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      client_reference_id: context.paymentId,
      success_url: `${baseUrl}/portal/billing/success?paymentId=${context.paymentId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/portal/billing/cancelled?paymentId=${context.paymentId}`,
      customer: context.stripeCustomerId ?? undefined,
      customer_creation: context.stripeCustomerId ? undefined : "always",
      customer_email: context.stripeCustomerId ? undefined : context.customerEmail,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: context.currency.toLowerCase(),
            product_data: {
              name: context.concept,
              description: `${context.projectName} · ${context.phaseTitle}`
            },
            unit_amount: context.amountCents
          }
        }
      ],
      payment_intent_data: {
        description: context.concept,
        metadata: {
          paymentId: context.paymentId,
          clientId: context.clientId,
          projectId: context.projectId,
          phaseId: context.phaseId
        }
      },
      metadata: {
        paymentId: context.paymentId,
        clientId: context.clientId,
        projectId: context.projectId,
        phaseId: context.phaseId
      },
      expires_at: buildStripeCheckoutExpiry(context.dueAt)
    });

    if (!session.url) {
      throw new Error("Stripe no devolvio una URL de checkout valida.");
    }

    const paymentIntentId =
      typeof session.payment_intent === "string" ? session.payment_intent : null;
    const customerId = typeof session.customer === "string" ? session.customer : null;

    return {
      provider: PaymentProvider.STRIPE,
      checkoutUrl: session.url,
      providerCheckoutId: session.id,
      providerPaymentId: paymentIntentId,
      stripeSessionId: session.id,
      stripePaymentIntentId: paymentIntentId,
      stripeCustomerId: customerId,
      expiresAt: session.expires_at ? new Date(session.expires_at * 1000) : null
    };
  }

  async expireCheckout(checkoutId: string) {
    const stripe = getStripeClient();

    if (!stripe) {
      return;
    }

    await stripe.checkout.sessions.expire(checkoutId);
  }
}

class MockPaymentProvider implements PaymentProviderAdapter {
  async createCheckout(context: PaymentCheckoutContext): Promise<PaymentCheckoutResult> {
    const baseUrl = getBaseUrl();

    return {
      provider: PaymentProvider.SYSTEM_MOCK,
      checkoutUrl: `${baseUrl}/portal/billing/payments/${context.paymentId}`,
      providerCheckoutId: `mock_checkout_${context.paymentId}`,
      providerPaymentId: `mock_payment_${context.paymentId}`,
      stripeSessionId: `mock_checkout_${context.paymentId}`,
      stripePaymentIntentId: `mock_payment_${context.paymentId}`
    };
  }
}

export function getAppBaseUrl() {
  return getBaseUrl();
}

export function isStripePaymentConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

export function getStripeWebhookSecret() {
  return process.env.STRIPE_WEBHOOK_SECRET?.trim() || null;
}

export function getStripePublishableKey() {
  return process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || null;
}

export function getStripeSdk() {
  return getStripeClient();
}

export function getPaymentProviderAdapter(): PaymentProviderAdapter {
  if (isStripePaymentConfigured()) {
    return new StripePaymentProvider();
  }

  return new MockPaymentProvider();
}
