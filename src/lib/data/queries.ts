import { cache } from "react";

import { withDatabaseFallback } from "@/lib/database";
import {
  demoCatalogCategories,
  demoCatalogModels,
  demoDemoPages,
  demoFaqs,
  demoPages,
  demoProjects,
  demoServices,
  demoTestimonials
} from "@/lib/data/demo-content";
import {
  getSpecialCatalogCategoryBySlug,
  getSpecialCatalogModelsForCategory,
  mergeSpecialAdminCatalogData,
  mergeSpecialCatalogCategoryCounts,
  mergeSpecialCatalogModels
} from "@/lib/demo/catalog-special-demos";
import { prisma } from "@/lib/prisma";

export const getServices = cache(async () =>
  withDatabaseFallback(
    () =>
      prisma.service.findMany({
        where: { status: "PUBLISHED", deletedAt: null },
        include: { category: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }]
      }),
    demoServices as never
  )
);

export const getServiceBySlug = cache(async (slug: string) =>
  withDatabaseFallback(
    () =>
      prisma.service.findUnique({
        where: { slug },
        include: { category: true }
      }),
    (demoServices.find((service) => service.slug === slug) ?? null) as never
  )
);

export const getProjects = cache(async () =>
  withDatabaseFallback(
    () =>
      prisma.portfolioProject.findMany({
        where: { status: "PUBLISHED", deletedAt: null },
        include: { testimonial: true },
        orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { year: "desc" }]
      }),
    demoProjects as never
  )
);

export const getProjectBySlug = cache(async (slug: string) =>
  withDatabaseFallback(
    () =>
      prisma.portfolioProject.findUnique({
        where: { slug },
        include: { testimonial: true }
      }),
    (demoProjects.find((project) => project.slug === slug) ?? null) as never
  )
);

export const getTestimonials = cache(async () =>
  withDatabaseFallback(
    () =>
      prisma.testimonial.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }]
      }),
    demoTestimonials as never
  )
);

export const getFaqs = cache(async () =>
  withDatabaseFallback(
    () =>
      prisma.fAQ.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }]
      }),
    demoFaqs as never
  )
);

export const getFeaturedFaqs = cache(async () => {
  const faqs = await getFaqs();
  return faqs.slice(0, 4);
});

export const getHomePageData = cache(async () => demoPages.home);

export const getCatalogCategories = cache(async () =>
  mergeSpecialCatalogCategoryCounts(
    await withDatabaseFallback(
      () =>
        prisma.catalogCategory.findMany({
          where: { status: "PUBLISHED", deletedAt: null },
          include: {
            _count: {
              select: {
                models: true
              }
            },
            models: {
              select: {
                slug: true
              }
            }
          },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
        }),
      demoCatalogCategories.map((category) => ({
        ...category,
        _count: {
          models: demoCatalogModels.filter((model) => model.categoryId === category.id).length
        },
        models: demoCatalogModels
          .filter((model) => model.categoryId === category.id)
          .map((model) => ({ slug: model.slug }))
      })) as never
    )
  )
);

export const getCatalogCategoryBySlug = cache(async (slug: string) => {
  const category = await withDatabaseFallback(
    () =>
      prisma.catalogCategory.findUnique({
        where: { slug },
        include: {
          models: {
            where: { status: "PUBLISHED", deletedAt: null },
            include: { demoPage: true },
            orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
          }
        }
      }),
    (() => {
      const fallbackCategory = demoCatalogCategories.find((item) => item.slug === slug);

      if (!fallbackCategory) {
        return null;
      }

      return {
        ...fallbackCategory,
        models: demoCatalogModels
          .filter((model) => model.category.slug === slug)
          .map((model) => ({
            ...model,
            demoPage: demoDemoPages.find((page) => page.modelId === model.id) ?? null
          }))
      } as never;
    })()
  );

  if (!category) {
    const specialCategory = getSpecialCatalogCategoryBySlug(slug);

    if (!specialCategory) {
      return null;
    }

    return {
      ...specialCategory,
      models: getSpecialCatalogModelsForCategory(slug)
    };
  }

  return mergeSpecialCatalogModels(category);
});

export const getDemoPageBySlug = cache(async (slug: string) =>
  withDatabaseFallback(
    () =>
      prisma.demoPage.findUnique({
        where: { slug },
        include: {
          model: {
            include: { category: true }
          }
        }
      }),
    (() => {
      const page = demoDemoPages.find((item) => item.slug === slug);

      if (!page) {
        return null as never;
      }

      const model = demoCatalogModels.find((item) => item.id === page.modelId);

      return {
        ...page,
        model: model
          ? {
              ...model,
              category: demoCatalogCategories.find((category) => category.id === model.categoryId) ?? null
            }
          : null
      } as never;
    })()
  )
);

export const getAdminDashboardData = cache(async () =>
  withDatabaseFallback(
    async () => {
      const [services, projects, leads, meetings, quotes, messages, recentLogs] = await Promise.all([
        prisma.service.count({ where: { deletedAt: null } }),
        prisma.portfolioProject.count({ where: { deletedAt: null } }),
        prisma.lead.count({ where: { deletedAt: null } }),
        prisma.meetingBooking.count(),
        prisma.quoteRequest.count(),
        prisma.contactMessage.count(),
        prisma.auditLog.findMany({
          take: 6,
          orderBy: { createdAt: "desc" },
          include: { actor: true }
        })
      ]);

      return {
        metrics: [
          { label: "Servicios activos", value: services.toString() },
          { label: "Casos publicados", value: projects.toString() },
          { label: "Leads registrados", value: leads.toString() },
          { label: "Reuniones", value: meetings.toString() },
          { label: "Presupuestos", value: quotes.toString() },
          { label: "Mensajes", value: messages.toString() }
        ],
        recentLogs
      };
    },
    {
      metrics: [
        { label: "Servicios activos", value: "3" },
        { label: "Casos publicados", value: "2" },
        { label: "Leads registrados", value: "8" },
        { label: "Reuniones", value: "4" },
        { label: "Presupuestos", value: "5" },
        { label: "Mensajes", value: "11" }
      ],
      recentLogs: [
        {
          id: "log-1",
          action: "publish",
          entityType: "service",
          description: "Nuevo servicio premium publicado.",
          createdAt: new Date(),
          actor: { name: "Ricardo Crespo" }
        }
      ]
    } as never
  )
);

export const getAdminCollections = cache(async () =>
  mergeSpecialAdminCatalogData(
    await withDatabaseFallback(
      async () => {
      const [
        categories,
        services,
        projects,
        testimonials,
        faqs,
        leads,
        messages,
        quotes,
        meetings,
        availabilityRules,
        files,
        settings,
        seoEntries,
        catalogCategories,
        catalogModels,
        demoPages,
        admins,
        auditLogs,
        pages
      ] = await Promise.all([
        prisma.serviceCategory.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.service.findMany({ include: { category: true }, orderBy: { sortOrder: "asc" } }),
        prisma.portfolioProject.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.fAQ.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.lead.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.quoteRequest.findMany({ include: { service: true }, orderBy: { createdAt: "desc" } }),
        prisma.meetingBooking.findMany({ orderBy: { startsAt: "asc" } }),
        prisma.availabilityRule.findMany({ orderBy: [{ weekday: "asc" }, { startTime: "asc" }] }),
        prisma.uploadedFile.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.siteSetting.findMany({ orderBy: [{ group: "asc" }, { key: "asc" }] }),
        prisma.sEOEntry.findMany({ orderBy: { updatedAt: "desc" } }),
        prisma.catalogCategory.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
          include: {
            _count: { select: { models: true } },
            models: {
              select: {
                slug: true
              }
            }
          }
        }),
        prisma.catalogModel.findMany({
          include: { category: true, demoPage: true },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
        }),
        prisma.demoPage.findMany({
          include: { model: { include: { category: true } } },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
        }),
        prisma.adminUser.findMany({ include: { role: true }, orderBy: { createdAt: "asc" } }),
        prisma.auditLog.findMany({
          include: { actor: true },
          orderBy: { createdAt: "desc" },
          take: 24
        }),
        prisma.publicPage.findMany({ orderBy: { sortOrder: "asc" } })
      ]);

      return {
        categories,
        services,
        projects,
        testimonials,
        faqs,
        leads,
        messages,
        quotes,
        meetings,
        availabilityRules,
        files,
        settings,
        seoEntries,
        catalogCategories,
        catalogModels,
        demoPages,
        admins,
        auditLogs,
        pages
      };
      },
      {
      categories: [
        { id: "cat-1", name: "Brand & Commerce", slug: "brand-commerce", description: "", status: "PUBLISHED" }
      ],
      services: demoServices,
      projects: demoProjects,
      testimonials: demoTestimonials,
      faqs: demoFaqs,
      leads: [],
      messages: [],
      quotes: [],
      meetings: [],
      availabilityRules: [],
      files: [],
      settings: [],
      seoEntries: [],
      catalogCategories: demoCatalogCategories.map((category) => ({
        ...category,
        _count: { models: demoCatalogModels.filter((model) => model.categoryId === category.id).length },
        models: demoCatalogModels
          .filter((model) => model.categoryId === category.id)
          .map((model) => ({ slug: model.slug }))
      })),
      catalogModels: demoCatalogModels.map((model) => ({
        ...model,
        demoPage: demoDemoPages.find((page) => page.modelId === model.id) ?? null
      })),
      demoPages: demoDemoPages.map((page) => ({
        ...page,
        model:
          (() => {
            const model = demoCatalogModels.find((item) => item.id === page.modelId);

            return model
              ? {
                  ...model,
                  category: demoCatalogCategories.find((category) => category.id === model.categoryId) ?? null
                }
              : null;
          })()
      })),
      admins: [],
      auditLogs: [],
      pages: []
      } as never
    )
  )
);
