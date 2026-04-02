"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { UserRole } from "@prisma/client";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { ZodError } from "zod";

import { requireAdminSession } from "@/lib/auth";
import {
  createPasswordResetToken,
  sendPasswordResetEmail
} from "@/lib/auth/password-reset";
import {
  adminUserSchema,
  buildAdminUserFieldErrors,
  type AdminUserActionState,
  type AdminUserTaskState
} from "@/lib/admin/user-management";
import { isDatabaseReady } from "@/lib/database";
import { MailConfigurationError, MailDeliveryError } from "@/lib/email";
import { sendClientActivationInvite } from "@/lib/portal/invites";
import { prisma } from "@/lib/prisma";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";

function listFromMultiline(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function audit(description: string, action: string, entityType: string, entityId?: string) {
  if (!(await isDatabaseReady())) {
    return;
  }

  const session = await requireAdminSession();

  await prisma.auditLog.create({
    data: {
      action,
      entityType,
      entityId,
      description,
      metadata: {
        actorEmail: session.user.email ?? null,
        actorName: session.user.name ?? session.user.email ?? "Administrador",
        actorUserId: session.user.id
      }
    }
  });
}

function buildManagedUserValues(formData: FormData) {
  return {
    userId: String(formData.get("userId") ?? ""),
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    username: String(formData.get("username") ?? ""),
    role: String(formData.get("role") ?? ""),
    companyName: String(formData.get("companyName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    taxId: String(formData.get("taxId") ?? "")
  };
}

function buildManagedUserFailure(
  message: string,
  values?: Record<string, string>,
  fieldErrors?: Record<string, string[]>
): AdminUserActionState {
  return {
    status: "error",
    message,
    values,
    fieldErrors
  };
}

function buildManagedUserTaskState(
  status: "success" | "error",
  message: string,
  values?: Record<string, string>
): AdminUserTaskState {
  return {
    status,
    message,
    values
  };
}

function buildUsersRedirectUrl(
  pathname: string,
  status: "success" | "error",
  message: string,
  q?: string
) {
  const params = new URLSearchParams();
  params.set("status", status);
  params.set("message", message);

  if (q?.trim()) {
    params.set("q", q.trim());
  }

  return `${pathname}?${params.toString()}`;
}

async function countAdmins() {
  return prisma.user.count({
    where: {
      role: UserRole.ADMIN
    }
  });
}

async function ensureManagedUserMutationAllowed({
  sessionUserId,
  targetUserId,
  nextRole,
  deleting
}: {
  sessionUserId: string;
  targetUserId: string;
  nextRole?: UserRole;
  deleting?: boolean;
}) {
  const targetUser = await prisma.user.findUnique({
    where: { id: targetUserId },
    select: {
      id: true,
      role: true,
      name: true,
      email: true
    }
  });

  if (!targetUser) {
    return {
      error: "El usuario indicado ya no existe."
    };
  }

  const adminCount = await countAdmins();

  if (deleting && targetUser.id === sessionUserId) {
    return {
      error: "No puedes eliminar tu propia cuenta desde el panel."
    };
  }

  if (!deleting && targetUser.id === sessionUserId && nextRole && nextRole !== UserRole.ADMIN) {
    return {
      error: "No puedes quitarte a ti mismo el rol ADMIN desde el panel."
    };
  }

  if (targetUser.role === UserRole.ADMIN && adminCount <= 1) {
    if (deleting) {
      return {
        error: "No puedes eliminar el ultimo administrador activo."
      };
    }

    if (nextRole && nextRole !== UserRole.ADMIN) {
      return {
        error: "Debe existir al menos un usuario con rol ADMIN."
      };
    }
  }

  return {
    targetUser
  };
}

async function validateUniqueManagedUserFields({
  userId,
  email,
  username
}: {
  userId?: string;
  email: string;
  username: string | null;
}) {
  const [emailOwner, usernameOwner] = await Promise.all([
    prisma.user.findUnique({
      where: { email },
      select: { id: true }
    }),
    username
      ? prisma.user.findUnique({
          where: { username },
          select: { id: true }
        })
      : Promise.resolve(null)
  ]);

  const fieldErrors: Record<string, string[]> = {};

  if (emailOwner && emailOwner.id !== userId) {
    fieldErrors.email = ["Ya existe un usuario con ese email."];
  }

  if (usernameOwner && usernameOwner.id !== userId) {
    fieldErrors.username = ["Ese nombre de usuario ya esta en uso."];
  }

  return fieldErrors;
}

export async function saveCategoryAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/categories");
  }

  const category = await prisma.serviceCategory.create({
    data: {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      description: String(formData.get("description") ?? ""),
      sortOrder: Number(formData.get("sortOrder") ?? 0)
    }
  });

  await audit(`Categoria creada: ${category.name}`, "category.create", "serviceCategory", category.id);
  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function saveServiceAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/services");
  }

  const service = await prisma.service.create({
    data: {
      categoryId: String(formData.get("categoryId")),
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      shortDescription: String(formData.get("shortDescription")),
      longDescription: String(formData.get("longDescription")),
      benefits: listFromMultiline(formData.get("benefits")),
      idealClient: String(formData.get("idealClient")),
      includedFeatures: listFromMultiline(formData.get("includedFeatures")),
      deliverables: listFromMultiline(formData.get("deliverables")),
      startingPrice: Number(formData.get("startingPrice")),
      maxPrice: Number(formData.get("maxPrice")),
      ctaLabel: String(formData.get("ctaLabel")),
      coverImage: String(formData.get("coverImage"))
    }
  });

  await audit(`Servicio creado: ${service.name}`, "service.create", "service", service.id);
  revalidatePath("/admin/services");
  revalidatePath("/services");
  revalidatePath("/catalog");
  redirect("/admin/services");
}

export async function saveFaqAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/faqs");
  }

  const faq = await prisma.fAQ.create({
    data: {
      question: String(formData.get("question")),
      answer: String(formData.get("answer")),
      topic: String(formData.get("topic")),
      isFeatured: formData.get("isFeatured") === "on"
    }
  });

  await audit(`FAQ creada: ${faq.question}`, "faq.create", "faq", faq.id);
  revalidatePath("/admin/faqs");
  revalidatePath("/faq");
  redirect("/admin/faqs");
}

export async function updateMeetingStatusAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/meetings");
  }

  const meeting = await prisma.meetingBooking.update({
    where: { id: String(formData.get("meetingId")) },
    data: {
      status: String(formData.get("status")) as "PENDING" | "CONFIRMED" | "CANCELLED" | "RESCHEDULED"
    }
  });

  await audit(
    `Reunion actualizada: ${meeting.id}`,
    "meeting.update",
    "meetingBooking",
    meeting.id
  );
  revalidatePath("/admin/meetings");
  redirect("/admin/meetings");
}

export async function saveAvailabilityRuleAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/meetings");
  }

  const rule = await prisma.availabilityRule.create({
    data: {
      label: String(formData.get("label")),
      weekday: Number(formData.get("weekday")),
      startTime: String(formData.get("startTime")),
      endTime: String(formData.get("endTime")),
      durationMin: Number(formData.get("durationMin")),
      timezone: String(formData.get("timezone"))
    }
  });

  await audit(
    `Regla de disponibilidad creada: ${rule.label}`,
    "availability.create",
    "availabilityRule",
    rule.id
  );
  revalidatePath("/admin/meetings");
  revalidatePath("/book");
  redirect("/admin/meetings");
}

export async function saveSettingAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/settings");
  }

  const rawValue = String(formData.get("value") ?? "");
  let parsedValue: unknown = rawValue;

  try {
    parsedValue = JSON.parse(rawValue);
  } catch {
    parsedValue = { value: rawValue };
  }

  const setting = await prisma.siteSetting.upsert({
    where: { key: String(formData.get("key")) },
    update: {
      label: String(formData.get("label")),
      group: String(formData.get("group")),
      value: parsedValue as object
    },
    create: {
      key: String(formData.get("key")),
      label: String(formData.get("label")),
      group: String(formData.get("group")),
      value: parsedValue as object
    }
  });

  await audit(`Ajuste guardado: ${setting.key}`, "setting.save", "siteSetting", setting.id);
  revalidatePath("/admin/settings");
  redirect("/admin/settings");
}

export async function saveSeoEntryAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/seo");
  }

  const targetType = String(formData.get("targetType"));
  const targetId = String(formData.get("targetId"));
  const data = {
    title: String(formData.get("title")),
    description: String(formData.get("description")),
    canonicalUrl: String(formData.get("canonicalUrl") ?? "") || null,
    robots: String(formData.get("robots") ?? "") || null
  };

  const where =
    targetType === "page"
      ? { pageId: targetId }
      : { serviceId: targetId };

  const seo = await prisma.sEOEntry.upsert({
    where,
    update: data,
    create: {
      ...data,
      ...(targetType === "page" ? { pageId: targetId } : {}),
      ...(targetType === "service" ? { serviceId: targetId } : {})
    }
  });

  await audit(`SEO guardado para ${targetType}`, "seo.save", "seoEntry", seo.id);
  revalidatePath("/admin/seo");
  redirect("/admin/seo");
}

export async function saveAdminUserAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/admins");
  }

  const email = String(formData.get("email")).trim().toLowerCase();
  const passwordHash = await bcrypt.hash(String(formData.get("password")), 12);
  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      name: String(formData.get("name")).trim(),
      passwordHash,
      passwordUpdatedAt: new Date(),
      role: UserRole.ADMIN
    },
    create: {
      name: String(formData.get("name")).trim(),
      email,
      passwordHash,
      passwordUpdatedAt: new Date(),
      role: UserRole.ADMIN
    }
  });

  await audit(`Nuevo admin creado o actualizado: ${admin.email}`, "admin.save", "user", admin.id);
  revalidatePath("/admin/admins");
  redirect("/admin/admins");
}

export async function saveManagedUserAction(
  _prevState: AdminUserActionState,
  formData: FormData
): Promise<AdminUserActionState> {
  const session = await requireAdminSession();
  const values = buildManagedUserValues(formData);

  if (!(await isDatabaseReady())) {
    return buildManagedUserFailure(
      "La base de datos no esta disponible en este momento.",
      values
    );
  }

  try {
    const parsed = adminUserSchema.parse({
      userId: formData.get("userId") || undefined,
      name: formData.get("name"),
      email: formData.get("email"),
      username: formData.get("username"),
      role: formData.get("role"),
      companyName: formData.get("companyName"),
      phone: formData.get("phone"),
      taxId: formData.get("taxId"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword")
    });

    const uniquenessErrors = await validateUniqueManagedUserFields({
      userId: parsed.userId,
      email: parsed.email,
      username: parsed.username
    });

    if (Object.keys(uniquenessErrors).length > 0) {
      return buildManagedUserFailure(
        "Revisa los datos del usuario.",
        values,
        uniquenessErrors
      );
    }

    if (parsed.userId) {
      const permission = await ensureManagedUserMutationAllowed({
        sessionUserId: session.user.id,
        targetUserId: parsed.userId,
        nextRole: parsed.role
      });

      if (permission.error) {
        return buildManagedUserFailure(permission.error, values);
      }
    }

    const passwordHash = parsed.password ? await bcrypt.hash(parsed.password, 12) : undefined;

    const user = parsed.userId
      ? await prisma.user.update({
          where: { id: parsed.userId },
          data: {
            name: parsed.name,
            email: parsed.email,
            username: parsed.username,
            role: parsed.role,
            companyName: parsed.companyName,
            phone: parsed.phone,
            taxId: parsed.taxId,
            ...(passwordHash
              ? {
                  passwordHash,
                  passwordUpdatedAt: new Date()
                }
              : {})
          }
        })
      : await prisma.user.create({
          data: {
            name: parsed.name,
            email: parsed.email,
            username: parsed.username,
            role: parsed.role,
            companyName: parsed.companyName,
            phone: parsed.phone,
            taxId: parsed.taxId,
            passwordHash: passwordHash!,
            passwordUpdatedAt: new Date()
          }
        });

    await audit(
      parsed.userId
        ? `Usuario actualizado: ${user.email}`
        : `Usuario creado: ${user.email}`,
      parsed.userId ? "user.update" : "user.create",
      "user",
      user.id
    );

    revalidatePath("/admin");
    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${user.id}`);
    revalidatePath("/admin/clients");

    redirect(
      buildUsersRedirectUrl(
        parsed.userId ? `/admin/users/${user.id}` : "/admin/users",
        "success",
        parsed.userId ? "Usuario actualizado correctamente." : "Usuario creado correctamente."
      )
    );
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof ZodError) {
      return buildManagedUserFailure(
        "Revisa los datos del usuario.",
        values,
        buildAdminUserFieldErrors(error)
      );
    }

    return buildManagedUserFailure("No se pudo guardar el usuario.", values);
  }
}

export async function resetManagedUserAccessAction(
  _prevState: AdminUserTaskState,
  formData: FormData
): Promise<AdminUserTaskState> {
  await requireAdminSession();

  const userId = String(formData.get("userId") ?? "").trim();

  if (!(await isDatabaseReady())) {
    return buildManagedUserTaskState(
      "error",
      "La base de datos no esta disponible en este momento."
    );
  }

  if (!userId) {
    return buildManagedUserTaskState("error", "Falta el usuario a restablecer.");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      companyName: true,
      passwordHash: true
    }
  });

  if (!user) {
    return buildManagedUserTaskState("error", "El usuario ya no existe.");
  }

  try {
    if (user.role === UserRole.CLIENT && !user.passwordHash) {
      const invite = await sendClientActivationInvite({
        userId: user.id,
        email: user.email,
        clientName: user.name,
        companyName: user.companyName,
        projectName: "tu portal de cliente"
      });

      await audit(
        `Invitacion de activacion reenviada a ${user.email}`,
        "user.access_reset",
        "clientAccessInvite",
        invite.id
      );

      revalidatePath("/admin");
      revalidatePath("/admin/clients");
      revalidatePath("/admin/users");
      revalidatePath(`/admin/users/${user.id}`);

      return buildManagedUserTaskState(
        "success",
        "Invitacion de activacion enviada correctamente."
      );
    }

    if (!user.passwordHash) {
      return buildManagedUserTaskState(
        "error",
        "La cuenta no tiene un acceso local compatible con reseteo por email."
      );
    }

    const reset = await createPasswordResetToken(user.email);
    let previewResetUrl: string | undefined;

    try {
      await sendPasswordResetEmail({
        to: user.email,
        resetUrl: reset.resetUrl
      });
    } catch (error) {
      if (!(error instanceof MailConfigurationError || error instanceof MailDeliveryError)) {
        throw error;
      }

      if (process.env.AUTH_TRUST_HOST === "true") {
        previewResetUrl = reset.resetUrl;
      } else {
        return buildManagedUserTaskState(
          "error",
          "No se pudo enviar el email de reseteo. Revisa la configuracion SMTP."
        );
      }
    }

    await audit(`Reset de acceso solicitado para ${user.email}`, "user.access_reset", "user", user.id);

    revalidatePath("/admin");
    revalidatePath("/admin/clients");
    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${user.id}`);

    return buildManagedUserTaskState(
      "success",
      previewResetUrl
        ? "Entorno local sin SMTP. Usa el enlace temporal generado abajo."
        : "Se ha enviado el email para restablecer el acceso.",
      previewResetUrl ? { previewResetUrl } : undefined
    );
  } catch {
    return buildManagedUserTaskState("error", "No se pudo restablecer el acceso.");
  }
}

export async function deleteManagedUserAction(formData: FormData) {
  const session = await requireAdminSession();
  const userId = String(formData.get("userId") ?? "");
  const q = String(formData.get("q") ?? "");
  const redirectTo = String(formData.get("redirectTo") ?? "/admin/users");

  if (!(await isDatabaseReady())) {
    redirect(buildUsersRedirectUrl(redirectTo, "error", "La base de datos no esta disponible.", q));
  }

  if (!userId) {
    redirect(buildUsersRedirectUrl(redirectTo, "error", "Falta el usuario a eliminar.", q));
  }

  const permission = await ensureManagedUserMutationAllowed({
    sessionUserId: session.user.id,
    targetUserId: userId,
    deleting: true
  });

  if (permission.error) {
    redirect(buildUsersRedirectUrl(redirectTo, "error", permission.error, q));
  }

  const deletedUser = await prisma.user.delete({
    where: { id: userId },
    select: {
      id: true,
      email: true
    }
  });

  await audit(`Usuario eliminado: ${deletedUser.email}`, "user.delete", "user", deletedUser.id);

  revalidatePath("/admin");
  revalidatePath("/admin/users");
  revalidatePath("/admin/clients");

  redirect(buildUsersRedirectUrl(redirectTo, "success", "Usuario eliminado correctamente.", q));
}

export async function saveCatalogCategoryAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/catalogo");
  }

  const category = await prisma.catalogCategory.create({
    data: {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      description: String(formData.get("description")),
      shortDescription: String(formData.get("shortDescription") ?? ""),
      coverImage: String(formData.get("coverImage")),
      sortOrder: Number(formData.get("sortOrder") ?? 0)
    }
  });

  await audit(
    `Sector de catálogo creado: ${category.name}`,
    "catalogCategory.create",
    "catalogCategory",
    category.id
  );
  revalidatePath("/admin/catalogo");
  revalidatePath("/catalogo");
  redirect("/admin/catalogo");
}

export async function saveCatalogModelAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/catalogo");
  }

  const model = await prisma.catalogModel.create({
    data: {
      categoryId: String(formData.get("categoryId")),
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      subtitle: String(formData.get("subtitle")),
      description: String(formData.get("description")),
      visualStyle: String(formData.get("visualStyle")),
      thumbnailImage: String(formData.get("thumbnailImage")),
      coverImage: String(formData.get("coverImage")),
      features: listFromMultiline(formData.get("features")),
      ctaLabel: String(formData.get("ctaLabel")),
      sortOrder: Number(formData.get("sortOrder") ?? 0)
    }
  });

  await audit(
    `Modelo de catálogo creado: ${model.name}`,
    "catalogModel.create",
    "catalogModel",
    model.id
  );
  revalidatePath("/admin/catalogo");
  revalidatePath("/catalogo");
  redirect("/admin/catalogo");
}

export async function saveDemoPageAction(formData: FormData) {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    redirect("/admin/demos");
  }

  const sectionsRaw = String(formData.get("sections") ?? "[]");
  let sections: unknown = [];

  try {
    sections = JSON.parse(sectionsRaw);
  } catch {
    sections = [
      {
        type: "trust-bar",
        items: [sectionsRaw]
      }
    ];
  }

  const demo = await prisma.demoPage.create({
    data: {
      modelId: String(formData.get("modelId")),
      title: String(formData.get("title")),
      slug: String(formData.get("slug")),
      businessName: String(formData.get("businessName")),
      sector: String(formData.get("sector")),
      styleVariant: String(formData.get("styleVariant")),
      layoutArchetype: String(formData.get("layoutArchetype")),
      interactionProfile: String(formData.get("interactionProfile")),
      ctaMode: String(formData.get("ctaMode")),
      navigationMode: String(formData.get("navigationMode")),
      tagline: String(formData.get("tagline")),
      intro: String(formData.get("intro")),
      heroImage: String(formData.get("heroImage")),
      theme: String(formData.get("theme")),
      sections: sections as object,
      primaryCta: String(formData.get("primaryCta")),
      secondaryCta: String(formData.get("secondaryCta") ?? ""),
      sortOrder: Number(formData.get("sortOrder") ?? 0)
    }
  });

  await audit(`Demo creada: ${demo.slug}`, "demoPage.create", "demoPage", demo.id);
  revalidatePath("/admin/demos");
  revalidatePath(`/demo/${demo.slug}`);
  revalidatePath(
    buildCanonicalDemoPath(demo.slug, {
      sector: demo.sector
    })
  );
  redirect("/admin/demos");
}
