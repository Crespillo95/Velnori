"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { RoleKey } from "@prisma/client";

import { requireAdminSession } from "@/lib/auth";
import { isDatabaseReady } from "@/lib/database";
import { prisma } from "@/lib/prisma";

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
      actorId: session.userId,
      action,
      entityType,
      entityId,
      description
    }
  });
}

export async function saveCategoryAction(formData: FormData) {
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

export async function savePortfolioAction(formData: FormData) {
  if (!(await isDatabaseReady())) {
    redirect("/admin/portfolio");
  }

  const project = await prisma.portfolioProject.create({
    data: {
      title: String(formData.get("title")),
      slug: String(formData.get("slug")),
      clientName: String(formData.get("clientName")),
      category: String(formData.get("category")),
      excerpt: String(formData.get("excerpt")),
      story: String(formData.get("story")),
      challenge: String(formData.get("challenge")),
      solution: String(formData.get("solution")),
      results: listFromMultiline(formData.get("results")),
      tags: listFromMultiline(formData.get("tags")),
      coverImage: String(formData.get("coverImage")),
      gallery: listFromMultiline(formData.get("gallery")),
      year: Number(formData.get("year"))
    }
  });

  await audit(`Proyecto creado: ${project.title}`, "project.create", "portfolioProject", project.id);
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
  redirect("/admin/portfolio");
}

export async function saveTestimonialAction(formData: FormData) {
  if (!(await isDatabaseReady())) {
    redirect("/admin/testimonials");
  }

  const testimonial = await prisma.testimonial.create({
    data: {
      authorName: String(formData.get("authorName")),
      role: String(formData.get("role")),
      company: String(formData.get("company")),
      quote: String(formData.get("quote")),
      isFeatured: formData.get("isFeatured") === "on"
    }
  });

  await audit(
    `Testimonio creado: ${testimonial.authorName}`,
    "testimonial.create",
    "testimonial",
    testimonial.id
  );
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials");
}

export async function saveFaqAction(formData: FormData) {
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
      : targetType === "service"
        ? { serviceId: targetId }
        : { portfolioProjectId: targetId };

  const seo = await prisma.sEOEntry.upsert({
    where,
    update: data,
    create: {
      ...data,
      ...(targetType === "page" ? { pageId: targetId } : {}),
      ...(targetType === "service" ? { serviceId: targetId } : {}),
      ...(targetType === "project" ? { portfolioProjectId: targetId } : {})
    }
  });

  await audit(`SEO guardado para ${targetType}`, "seo.save", "seoEntry", seo.id);
  revalidatePath("/admin/seo");
  redirect("/admin/seo");
}

export async function saveAdminUserAction(formData: FormData) {
  if (!(await isDatabaseReady())) {
    redirect("/admin/admins");
  }

  const roleKey = String(formData.get("roleKey")) as RoleKey;
  const role = await prisma.role.findUnique({ where: { key: roleKey } });

  if (!role) {
    redirect("/admin/admins");
  }

  const admin = await prisma.adminUser.create({
    data: {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      passwordHash: await bcrypt.hash(String(formData.get("password")), 10),
      roleId: role.id
    }
  });

  await audit(`Nuevo admin creado: ${admin.email}`, "admin.create", "adminUser", admin.id);
  revalidatePath("/admin/admins");
  redirect("/admin/admins");
}

export async function saveCatalogCategoryAction(formData: FormData) {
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
  redirect("/admin/demos");
}
