"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createCalendarEvent, getAvailableSlots } from "@/lib/calendar";
import { loginAdmin, logoutAdmin } from "@/lib/auth";
import { isDatabaseReady } from "@/lib/database";
import { sendNotificationEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { storeUploadedFile } from "@/lib/storage";
import { bookingSchema, contactSchema, loginSchema, quoteSchema } from "@/lib/validation/forms";

import type { ActionState } from "@/lib/actions/shared";

async function ensureLead(input: {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  source: string;
}) {
  const existing = await prisma.lead.findFirst({
    where: {
      email: input.email,
      deletedAt: null
    }
  });

  if (existing) {
    return prisma.lead.update({
      where: { id: existing.id },
      data: {
        fullName: input.fullName,
        phone: input.phone,
        company: input.company,
        source: input.source,
        lastActivityAt: new Date()
      }
    });
  }

  return prisma.lead.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      company: input.company,
      source: input.source,
      lastActivityAt: new Date()
    }
  });
}

async function persistUploads({
  files,
  owner,
  leadId,
  contactMessageId,
  quoteRequestId,
  meetingBookingId
}: {
  files: File[];
  owner: "CONTACT" | "QUOTE" | "MEETING";
  leadId?: string;
  contactMessageId?: string;
  quoteRequestId?: string;
  meetingBookingId?: string;
}) {
  for (const file of files) {
    if (!file || file.size === 0) {
      continue;
    }

    const stored = await storeUploadedFile(file);

    await prisma.uploadedFile.create({
      data: {
        owner,
        leadId,
        contactMessageId,
        quoteRequestId,
        meetingBookingId,
        ...stored
      }
    });
  }
}

function guardSpam(formData: FormData) {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim()) {
    throw new Error("Spam detected.");
  }
}

export async function sendContactAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    if (!(await isDatabaseReady())) {
      return {
        status: "error",
        message: "La base de datos no está disponible. La web pública sigue operativa, pero este formulario está desactivado."
      };
    }

    guardSpam(formData);

    const values = contactSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message")
    });

    const lead = await ensureLead({
      fullName: values.name,
      email: values.email,
      phone: values.phone,
      source: "contact-form"
    });

    const message = await prisma.contactMessage.create({
      data: {
        leadId: lead.id,
        name: values.name,
        email: values.email,
        phone: values.phone,
        subject: values.subject,
        message: values.message,
        source: "contact-page"
      }
    });

    const files = formData
      .getAll("attachments")
      .filter((item): item is File => item instanceof File && item.size > 0);

    await persistUploads({
      files,
      owner: "CONTACT",
      leadId: lead.id,
      contactMessageId: message.id
    });

    await prisma.auditLog.create({
      data: {
        action: "contact.created",
        entityType: "contactMessage",
        entityId: message.id,
        description: `Nuevo mensaje de contacto de ${values.name}.`
      }
    });

    await sendNotificationEmail({
      subject: `Nuevo mensaje de contacto · ${values.subject}`,
      html: `<p><strong>${values.name}</strong> ha enviado un nuevo mensaje.</p><p>${values.message}</p>`
    });

    revalidatePath("/admin/messages");
    revalidatePath("/admin/leads");

    return {
      status: "success",
      message: "Mensaje enviado. Te responderé con contexto y siguientes pasos."
    };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "No se pudo enviar el mensaje."
    };
  }
}

export async function submitQuoteAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    if (!(await isDatabaseReady())) {
      return {
        status: "error",
        message: "La base de datos no está disponible. La solicitud de presupuesto está desactivada temporalmente."
      };
    }

    guardSpam(formData);

    const values = quoteSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      projectType: formData.get("projectType"),
      budgetRange: formData.get("budgetRange"),
      timeline: formData.get("timeline"),
      objectives: formData.get("objectives"),
      references: formData.get("references"),
      serviceId: formData.get("serviceId")
    });

    const lead = await ensureLead({
      fullName: values.name,
      email: values.email,
      phone: values.phone,
      company: values.company,
      source: "quote-form"
    });

    const quote = await prisma.quoteRequest.create({
      data: {
        leadId: lead.id,
        serviceId: values.serviceId || undefined,
        name: values.name,
        email: values.email,
        phone: values.phone,
        company: values.company,
        budgetRange: values.budgetRange,
        timeline: values.timeline,
        projectType: values.projectType,
        objectives: values.objectives,
        references: values.references
      }
    });

    const files = formData
      .getAll("attachments")
      .filter((item): item is File => item instanceof File && item.size > 0);

    await persistUploads({
      files,
      owner: "QUOTE",
      leadId: lead.id,
      quoteRequestId: quote.id
    });

    await prisma.auditLog.create({
      data: {
        action: "quote.created",
        entityType: "quoteRequest",
        entityId: quote.id,
        description: `Nueva solicitud de presupuesto de ${values.name}.`
      }
    });

    await sendNotificationEmail({
      subject: `Nuevo presupuesto · ${values.projectType}`,
      html: `<p><strong>${values.name}</strong> ha solicitado presupuesto.</p><p>${values.objectives}</p>`
    });

    revalidatePath("/admin/quotes");
    revalidatePath("/admin/leads");

    return {
      status: "success",
      message: "Solicitud recibida. Revisaré el briefing y te responderé con una propuesta clara."
    };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "No se pudo enviar la solicitud."
    };
  }
}

export async function bookMeetingAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    if (!(await isDatabaseReady())) {
      return {
        status: "error",
        message: "La agenda está desactivada mientras no haya conexión con la base de datos."
      };
    }

    guardSpam(formData);

    const values = bookingSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      notes: formData.get("notes"),
      timezone: formData.get("timezone"),
      startsAt: formData.get("startsAt")
    });

    const slots = await getAvailableSlots();
    const selectedSlot = slots.find(
      (slot) => slot.startsAt.toISOString() === values.startsAt
    );

    if (!selectedSlot) {
      return {
        status: "error",
        message: "Ese slot ya no esta disponible. Elige otro y vuelve a intentarlo."
      };
    }

    const lead = await ensureLead({
      fullName: values.name,
      email: values.email,
      company: values.company,
      source: "booking-form"
    });

    const calendarEvent = await createCalendarEvent({
      title: `Intro call · ${values.name}`,
      startsAt: selectedSlot.startsAt,
      endsAt: selectedSlot.endsAt
    });

    const meeting = await prisma.meetingBooking.create({
      data: {
        leadId: lead.id,
        name: values.name,
        email: values.email,
        company: values.company,
        notes: values.notes,
        timezone: values.timezone,
        startsAt: selectedSlot.startsAt,
        endsAt: selectedSlot.endsAt,
        status: "CONFIRMED",
        calendarEventId: calendarEvent.eventId,
        meetingUrl: calendarEvent.meetingUrl
      }
    });

    await prisma.auditLog.create({
      data: {
        action: "meeting.booked",
        entityType: "meetingBooking",
        entityId: meeting.id,
        description: `Reserva confirmada para ${values.name}.`
      }
    });

    await sendNotificationEmail({
      subject: "Nueva reunión reservada",
      html: `<p>Se ha reservado una nueva reunión para ${selectedSlot.startsAt.toLocaleString("es-ES")}.</p>`
    });

    revalidatePath("/admin/meetings");
    revalidatePath("/admin/leads");
    revalidatePath("/book");

    return {
      status: "success",
      message: `Reunión confirmada. ${calendarEvent.meetingUrl ? `Link: ${calendarEvent.meetingUrl}` : "Te enviaré los detalles por email."}`
    };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "No se pudo reservar la reunión."
    };
  }
}

export async function loginAdminAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    if (!(await isDatabaseReady())) {
      return {
        status: "error",
        message: "El panel admin está desactivado mientras la base de datos no esté disponible."
      };
    }

    const values = loginSchema.parse({
      email: formData.get("email"),
      password: formData.get("password")
    });

    const user = await loginAdmin(values.email, values.password);

    if (!user) {
      return {
        status: "error",
        message: "Credenciales incorrectas."
      };
    }
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "No se pudo iniciar sesión."
    };
  }

  redirect("/admin");
}

export async function logoutAdminAction() {
  await logoutAdmin();
  redirect("/admin/login");
}
