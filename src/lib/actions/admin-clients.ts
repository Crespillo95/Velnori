"use server";

import { revalidatePath } from "next/cache";
import { UserRole } from "@prisma/client";
import { ZodError } from "zod";

import { requireAdminSession } from "@/lib/auth";
import { ensureClientUserByEmail, resolveQuoteServiceSelection } from "@/lib/clients";
import { isDatabaseReady } from "@/lib/database";
import { MailConfigurationError, MailDeliveryError } from "@/lib/email";
import { buildPortalFieldErrors, type PortalActionState } from "@/lib/portal/action-state";
import {
  adminClientAccessInviteSchema,
  adminClientProfileSchema,
  adminQuoteRequestUpdateSchema
} from "@/lib/portal/schemas";
import { sendClientActivationInvite } from "@/lib/portal/invites";
import { prisma } from "@/lib/prisma";

function buildFailure(
  message: string,
  values?: Record<string, string>,
  fieldErrors?: Record<string, string[]>
): PortalActionState {
  return {
    status: "error",
    message,
    values,
    fieldErrors
  };
}

function buildSafeValues(entries: Array<[string, string]>) {
  return Object.fromEntries(entries.filter(([, value]) => value.trim()));
}

async function logAdminClientAudit(input: {
  action: string;
  description: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
}) {
  const session = await requireAdminSession();

  await prisma.auditLog.create({
    data: {
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      description: input.description,
      metadata: {
        ...input.metadata,
        actorUserId: session.user.id,
        actorEmail: session.user.email ?? null
      }
    }
  });
}

export async function saveAdminClientProfileAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  await requireAdminSession();

  const values = buildSafeValues([
    ["clientId", String(formData.get("clientId") ?? "")],
    ["clientGroupEmail", String(formData.get("clientGroupEmail") ?? "")],
    ["name", String(formData.get("name") ?? "")],
    ["email", String(formData.get("email") ?? "")],
    ["phone", String(formData.get("phone") ?? "")],
    ["companyName", String(formData.get("companyName") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no está disponible ahora mismo.", values);
  }

  try {
    const parsed = adminClientProfileSchema.parse({
      clientId: formData.get("clientId"),
      clientGroupEmail: formData.get("clientGroupEmail"),
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      companyName: formData.get("companyName")
    });
    const normalizedTargetEmail = parsed.email.toLowerCase();
    const normalizedGroupEmail = parsed.clientGroupEmail.toLowerCase();
    const emailOwner = await prisma.user.findUnique({
      where: {
        email: normalizedTargetEmail
      },
      select: {
        id: true,
        role: true
      }
    });

    if (emailOwner && parsed.clientId && emailOwner.id !== parsed.clientId) {
      return buildFailure("Ese email ya pertenece a otro usuario.", values, {
        email: ["Ya existe otro usuario con ese email."]
      });
    }

    if (emailOwner && !parsed.clientId && emailOwner.role !== UserRole.CLIENT) {
      return buildFailure("Ese email ya pertenece a otro tipo de usuario.", values, {
        email: ["El email ya está ocupado por un usuario no cliente."]
      });
    }

    const client = parsed.clientId
      ? await prisma.user.findFirst({
          where: {
            id: parsed.clientId,
            role: UserRole.CLIENT
          },
          select: {
            id: true
          }
        })
      : null;

    if (parsed.clientId && !client) {
      return buildFailure("El cliente seleccionado ya no existe.", values, {
        clientId: ["No se encontró el cliente que intentas editar."]
      });
    }

    const savedClient = parsed.clientId
      ? await prisma.user.update({
          where: { id: parsed.clientId },
          data: {
            name: parsed.name,
            email: normalizedTargetEmail,
            phone: parsed.phone,
            companyName: parsed.companyName
          },
          select: {
            id: true,
            name: true,
            email: true
          }
        })
      : await ensureClientUserByEmail(prisma, {
          name: parsed.name,
          email: normalizedTargetEmail,
          phone: parsed.phone,
          companyName: parsed.companyName
        });

    if (!savedClient) {
      return buildFailure("No se pudo crear el cliente porque el email ya está reservado.", values, {
        email: ["Ese email pertenece a un usuario no compatible con clientes."]
      });
    }

    await prisma.$transaction([
      prisma.quoteRequest.updateMany({
        where: {
          OR: [
            {
              userId: savedClient.id
            },
            {
              userId: null,
              email: {
                equals: normalizedGroupEmail,
                mode: "insensitive"
              }
            }
          ]
        },
        data: {
          userId: savedClient.id,
          name: parsed.name,
          email: normalizedTargetEmail,
          phone: parsed.phone,
          company: parsed.companyName
        }
      }),
      prisma.contractRequest.updateMany({
        where: {
          OR: [
            {
              userId: savedClient.id
            },
            {
              userId: null,
              email: {
                equals: normalizedGroupEmail,
                mode: "insensitive"
              }
            }
          ]
        },
        data: {
          userId: savedClient.id,
          name: parsed.name,
          email: normalizedTargetEmail,
          phone: parsed.phone,
          companyName: parsed.companyName ?? undefined
        }
      })
    ]);

    await logAdminClientAudit({
      action: "client.admin_saved",
      description: `Cliente ${savedClient.name} actualizado desde administración.`,
      entityType: "user",
      entityId: savedClient.id,
      metadata: {
        email: savedClient.email,
        linkedFromGroupEmail: normalizedGroupEmail
      }
    });

    revalidatePath("/admin/clients");
    revalidatePath("/admin/quotes");

    return {
      status: "success",
      message: "Datos del cliente guardados correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return buildFailure(
        "Revisa los datos del cliente antes de guardar.",
        values,
        buildPortalFieldErrors(error)
      );
    }

    return buildFailure("No se pudieron guardar los datos del cliente.", values);
  }
}

export async function updateAdminQuoteRequestAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  await requireAdminSession();

  const values = buildSafeValues([
    ["quoteRequestId", String(formData.get("quoteRequestId") ?? "")],
    ["serviceSelection", String(formData.get("serviceSelection") ?? "")],
    ["projectType", String(formData.get("projectType") ?? "")],
    ["budgetRange", String(formData.get("budgetRange") ?? "")],
    ["timeline", String(formData.get("timeline") ?? "")],
    ["objectives", String(formData.get("objectives") ?? "")],
    ["references", String(formData.get("references") ?? "")],
    ["status", String(formData.get("status") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no está disponible ahora mismo.", values);
  }

  try {
    const parsed = adminQuoteRequestUpdateSchema.parse({
      quoteRequestId: formData.get("quoteRequestId"),
      serviceSelection: formData.get("serviceSelection"),
      projectType: formData.get("projectType"),
      budgetRange: formData.get("budgetRange"),
      timeline: formData.get("timeline"),
      objectives: formData.get("objectives"),
      references: formData.get("references"),
      status: formData.get("status")
    });
    const service = await resolveQuoteServiceSelection(prisma, parsed.serviceSelection);

    const quoteRequest = await prisma.quoteRequest.update({
      where: {
        id: parsed.quoteRequestId
      },
      data: {
        serviceId: service?.id,
        serviceSelection: parsed.serviceSelection,
        projectType: parsed.projectType,
        budgetRange: parsed.budgetRange,
        timeline: parsed.timeline,
        objectives: parsed.objectives,
        references: parsed.references,
        status: parsed.status
      },
      select: {
        id: true,
        projectType: true
      }
    });

    await logAdminClientAudit({
      action: "quote.admin_updated",
      description: `Presupuesto ${quoteRequest.projectType} actualizado desde administración.`,
      entityType: "quoteRequest",
      entityId: quoteRequest.id,
      metadata: {
        serviceSelection: parsed.serviceSelection ?? null,
        resolvedServiceId: service?.id ?? null
      }
    });

    revalidatePath("/admin/clients");
    revalidatePath("/admin/quotes");

    return {
      status: "success",
      message: "Presupuesto actualizado correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return buildFailure(
        "Revisa los datos del presupuesto antes de guardar.",
        values,
        buildPortalFieldErrors(error)
      );
    }

    return buildFailure("No se pudo actualizar el presupuesto.", values);
  }
}

export async function sendAdminClientActivationInviteAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  await requireAdminSession();

  const values = buildSafeValues([
    ["clientUserId", String(formData.get("clientUserId") ?? "")],
    ["email", String(formData.get("email") ?? "")],
    ["clientName", String(formData.get("clientName") ?? "")],
    ["companyName", String(formData.get("companyName") ?? "")],
    ["projectLabel", String(formData.get("projectLabel") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no está disponible ahora mismo.", values);
  }

  try {
    const parsed = adminClientAccessInviteSchema.parse({
      clientUserId: formData.get("clientUserId"),
      email: formData.get("email"),
      clientName: formData.get("clientName"),
      companyName: formData.get("companyName"),
      projectLabel: formData.get("projectLabel")
    });

    const client = await prisma.user.findFirst({
      where: {
        id: parsed.clientUserId,
        role: UserRole.CLIENT
      },
      select: {
        id: true,
        name: true,
        email: true,
        companyName: true,
        passwordHash: true
      }
    });

    if (!client) {
      return buildFailure("El cliente indicado ya no existe.", values, {
        clientUserId: ["No se encontró el cliente seleccionado."]
      });
    }

    if (client.passwordHash) {
      return buildFailure(
        "La cuenta ya está activada. Si necesita recuperar acceso, usa el flujo de recuperación de contraseña.",
        values
      );
    }

    const invite = await sendClientActivationInvite({
      userId: client.id,
      email: client.email,
      clientName: client.name,
      companyName: client.companyName,
      projectName: parsed.projectLabel ?? "tu portal de cliente"
    });

    await logAdminClientAudit({
      action: "client.activation_invite_sent",
      description: `Invitación de activación reenviada a ${client.email}.`,
      entityType: "clientAccessInvite",
      entityId: invite.id,
      metadata: {
        clientUserId: client.id,
        expiresAt: invite.expiresAt.toISOString()
      }
    });

    revalidatePath("/admin/clients");

    return {
      status: "success",
      message: "Invitación enviada correctamente al cliente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return buildFailure(
        "No se pudo preparar la invitación.",
        values,
        buildPortalFieldErrors(error)
      );
    }

    if (error instanceof MailConfigurationError || error instanceof MailDeliveryError) {
      return buildFailure(
        "No se pudo enviar el email de activación. Revisa la configuración SMTP antes de reintentarlo.",
        values
      );
    }

    return buildFailure("No se pudo enviar la invitación de activación.", values);
  }
}
