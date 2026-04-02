import { cache } from "react";
import { UserRole } from "@prisma/client";

import { isDatabaseReady, withDatabaseFallback } from "@/lib/database";
import type { Locale } from "@/lib/i18n/config";
import { localizeDemoContent } from "@/lib/i18n/demo-translations";
import {
  demoCatalogCategories,
  demoCatalogModels,
  demoDemoPages,
  demoFaqs,
  demoPages,
  demoServices
} from "@/lib/data/demo-content";
import {
  getAllCatalogSpecialDemos,
  getSpecialCatalogCategoryBySlug,
  getSpecialCatalogModelsForCategory,
  mergeSpecialAdminCatalogData,
  mergeSpecialCatalogCategoryCounts,
  mergeSpecialCatalogModels
} from "@/lib/demo/catalog-special-demos";
import {
  electricLocalServicesPremiumCatalogModels,
  electricLocalServicesPremiumDemos
} from "@/lib/demo/local-services-premium-demos";
import { reformShowcaseCatalogModels, reformShowcaseDemos } from "@/lib/demo/reform-showcase-demos";
import {
  buildDemoShowcaseBadge,
  buildDemoShowcaseDescription,
  type DemoShowcaseItem
} from "@/lib/marketing/demo-showcase";
import {
  getCatalogDbFallbackDemoByModelSlug,
  getCatalogDbFallbackDemoBySlug,
  getCatalogDbFallbackDemoEntries
} from "@/lib/demo/catalog-db-fallback-demos";
import { prisma } from "@/lib/prisma";
import {
  applyCatalogSectorTaxonomy,
  getCatalogSectorAliases,
  mergeCatalogSectorRecords,
  resolveCatalogSectorSlug
} from "@/lib/seo/catalog-taxonomy";
import {
  buildCanonicalDemoPath,
  getCanonicalDemoSectorLabel,
  getDemoSeoRouteByLegacySlug,
  slugifyRouteSegment
} from "@/lib/seo/demo-routes";

const localizedHomePageData = {
  es: demoPages.home,
  en: {
    title:
      "Premium websites, landing pages, and automation systems for businesses that need to sell with more clarity.",
    subtitle:
      "VELNORI-WEB designs premium business websites, custom landing pages, ecommerce experiences, AI-assisted flows, and automations connected to how each company actually attracts, sells, and operates.",
    stats: [
      { label: "Sectors with demos", value: "8" },
      { label: "System layers", value: "4" },
      { label: "Connectable blocks", value: "6" }
    ]
  }
} satisfies Record<Locale, typeof demoPages.home>;

const faqTranslationMap = new Map<
  string,
  {
    question: string;
    answer: string;
    topic: string;
  }
>([
  [
    "¿Qué tipo de páginas web hacéis?",
    {
      question: "What type of websites do you build?",
      answer:
        "We design and build corporate websites, lead-generation landing pages, visual portfolios, sector-specific websites, redesigns, and tailored solutions depending on the business.",
      topic: "Services"
    }
  ],
  [
    "¿Para qué negocios trabajáis?",
    {
      question: "What kind of businesses do you work with?",
      answer:
        "We work with restaurants, dentists, electricians, law firms, clinics, interior design studios, local businesses, personal brands, and other professional services that need a serious, well-presented website.",
      topic: "Sectors"
    }
  ],
  [
    "¿Cuánto tarda el proceso?",
    {
      question: "How long does the process take?",
      answer:
        "It depends on the scope. A landing page or compact website can be delivered in a few weeks. A broader website with more structure or modules needs more time. We always confirm the timeline before we start.",
      topic: "Timelines"
    }
  ],
  [
    "¿Se puede adaptar una demo del catálogo a mi negocio?",
    {
      question: "Can a catalog demo be adapted to my business?",
      answer:
        "Yes. The catalog helps you choose a visual direction and a starting structure. After that, we adapt the design, content, sections, and functionality to the real business.",
      topic: "Catalog"
    }
  ],
  [
    "¿Se puede pedir una web completamente a medida?",
    {
      question: "Can I request a fully custom website?",
      answer:
        "Yes. If no demo fits completely, we define a tailored website around your goal, the type of service you offer, and the level of presence you need.",
      topic: "Custom"
    }
  ],
  [
    "¿La web puede incluir formulario, contacto o calendario de reserva?",
    {
      question: "Can the website include forms, contact, or a booking calendar?",
      answer:
        "Yes. We can integrate contact forms, quote requests, meeting booking, catalogs, FAQs, and other useful pieces to capture and manage opportunities.",
      topic: "Features"
    }
  ],
  [
    "¿Cómo se solicita presupuesto?",
    {
      question: "How do I request a proposal?",
      answer:
        "You can use the proposal form or book a call. We review the sector, type of website, scope, and goals to recommend the most suitable solution.",
      topic: "Proposal"
    }
  ]
]);

function localizeFaqRecords<T extends { question: string; answer: string; topic: string }>(
  faqs: T[],
  locale: Locale
) {
  if (locale === "es") {
    return faqs;
  }

  return faqs.map((faq) => {
    const translation = faqTranslationMap.get(faq.question);
    return translation ? { ...faq, ...translation } : faq;
  });
}

const integratedLocalServiceCatalogModels = [...electricLocalServicesPremiumCatalogModels, ...reformShowcaseCatalogModels];
const integratedLocalServiceDemos = [...electricLocalServicesPremiumDemos, ...reformShowcaseDemos];

function normalizeEmail(value: string | null | undefined) {
  return value?.trim().toLowerCase() ?? "";
}

function filterConvertedLeads<T extends { email: string }>(
  leads: T[],
  convertedEmails: Iterable<string>
) {
  const normalizedConvertedEmails = new Set(
    [...convertedEmails].map((email) => normalizeEmail(email)).filter(Boolean)
  );

  return leads.filter((lead) => !normalizedConvertedEmails.has(normalizeEmail(lead.email)));
}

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

export const getFaqs = cache(async (locale: Locale = "es") =>
  localizeFaqRecords(
    await withDatabaseFallback(async () => {
      const faqs = await prisma.fAQ.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }]
      });

      return faqs.length > 0 ? faqs : (demoFaqs as never);
    }, demoFaqs as never),
    locale
  )
);

export const getFeaturedFaqs = cache(async (locale: Locale = "es") => {
  const faqs = await getFaqs(locale);
  return faqs.slice(0, 4);
});

export const getHomePageData = cache(async (locale: Locale = "es") => localizedHomePageData[locale]);

function toHomeDemoShowcaseItem(
  page: {
    id: string;
    slug: string;
    businessName: string;
    sector: string;
    tagline: string;
    intro: string;
    heroImage: string;
    primaryCta?: string | null;
    model?: {
      visualStyle?: string | null;
      thumbnailImage?: string;
      category?: {
        name: string;
        slug: string;
      } | null;
    } | null;
  },
  locale: Locale = "es"
): DemoShowcaseItem {
  const sectorLabel = getCanonicalDemoSectorLabel(page.slug, {
    categorySlug: page.model?.category?.slug,
    sector: page.model?.category?.name ?? page.sector
  }, locale);
  const sectorSlug =
    getDemoSeoRouteByLegacySlug(page.slug)?.sectorSlug ??
    resolveCatalogSectorSlug(page.model?.category?.slug ?? page.sector) ??
    slugifyRouteSegment(page.sector);

  return {
    id: page.id,
    slug: page.slug,
    title: page.businessName,
    sector: sectorLabel,
    sectorSlug,
    description:
      locale === "en"
        ? "Interactive demo ready to explore."
        : buildDemoShowcaseDescription(page.tagline, page.intro),
    image: page.heroImage || page.model?.thumbnailImage || "/logo.png",
    href: buildCanonicalDemoPath(page.slug, {
      categorySlug: page.model?.category?.slug,
      sector: page.sector
    }),
    badge: buildDemoShowcaseBadge(page.model?.visualStyle),
    ctaLabel: locale === "en" ? "Open demo" : "Abrir demo"
  };
}

export const getHomeDemoShowcaseItems = cache(async (locale: Locale = "es", limit = 10) => {
  const databaseItems = await withDatabaseFallback(
    () =>
      prisma.demoPage.findMany({
        where: { status: "PUBLISHED", deletedAt: null },
        include: {
          model: {
            include: {
              category: true
            }
          }
        },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
      }),
    [] as never
  );

  const mergedItems = [...databaseItems.map((item) => toHomeDemoShowcaseItem(item, locale))];

  for (const demo of localizeDemoContent(integratedLocalServiceDemos, locale)) {
    if (mergedItems.some((item) => item.slug === demo.slug)) {
      continue;
    }

    mergedItems.push(
      toHomeDemoShowcaseItem({
        id: demo.model.id,
        slug: demo.slug,
        businessName: demo.pageMeta.businessName,
        sector: demo.pageMeta.sector,
        tagline: demo.pageMeta.tagline,
        intro: demo.pageMeta.intro,
        heroImage: demo.pageMeta.heroImage,
        primaryCta: demo.pageMeta.primaryCta,
        model: {
          visualStyle: demo.model.visualStyle,
          thumbnailImage: demo.model.thumbnailImage,
          category: {
            name: demo.categorySlug === "electricistas" ? "Electricistas" : "Empresas de reformas",
            slug: demo.categorySlug
          }
        }
      }, locale)
    );
  }

  for (const demo of localizeDemoContent(getAllCatalogSpecialDemos(), locale)) {
    if ("showInHomeShowcase" in demo && demo.showInHomeShowcase === false) {
      continue;
    }

    if (mergedItems.some((item) => item.slug === demo.slug)) {
      continue;
    }

    const category = getSpecialCatalogCategoryBySlug(demo.categorySlug);

    mergedItems.push(
      toHomeDemoShowcaseItem({
        id: demo.identifier,
        slug: demo.slug,
        businessName: demo.pageMeta.businessName,
        sector: demo.pageMeta.sector,
        tagline: demo.pageMeta.tagline,
        intro: demo.pageMeta.intro,
        heroImage: demo.pageMeta.heroImage,
        primaryCta: demo.pageMeta.primaryCta,
        model: {
          visualStyle: demo.model.visualStyle,
          thumbnailImage: demo.model.thumbnailImage,
          category: category
            ? {
                name: category.name,
                slug: category.slug
              }
            : null
        }
      }, locale)
    );
  }

  return mergedItems.slice(0, Math.max(1, limit));
});

function buildLocalServiceCategorySummaryRecords(locale: Locale = "es") {
  const localizedCatalogModels = localizeDemoContent(integratedLocalServiceCatalogModels, locale);
  const grouped = new Map<
    string,
    {
      id: string;
      slug: string;
      name?: string;
      description?: string;
      shortDescription?: string | null;
      coverImage?: string;
      _count: { models: number };
      models: Array<{ slug: string }>;
    }
  >();

  for (const model of localizedCatalogModels) {
    const categorySlug = resolveCatalogSectorSlug(model.category.slug) ?? model.category.slug;
    const existing = grouped.get(categorySlug);
    const fallbackMeta =
      demoCatalogCategories.find((category) => {
        const normalizedCategorySlug = resolveCatalogSectorSlug(category.slug) ?? category.slug;
        return normalizedCategorySlug === categorySlug || category.slug === categorySlug;
      }) ?? null;

    if (!existing) {
      grouped.set(categorySlug, {
        id: fallbackMeta?.id ?? `local-services-${categorySlug}`,
        slug: categorySlug,
        name: fallbackMeta?.name,
        description: fallbackMeta?.description,
        shortDescription: fallbackMeta?.shortDescription,
        coverImage: fallbackMeta?.coverImage ?? model.coverImage,
        _count: { models: 1 },
        models: [{ slug: model.slug }]
      });
      continue;
    }

    if (!existing.models.some((item) => item.slug === model.slug)) {
      existing.models.push({ slug: model.slug });
      existing._count.models = existing.models.length;
    }
  }

  return [...grouped.values()];
}

function buildLocalServiceDetailedCategoryRecords(aliases: string[], locale: Locale = "es") {
  const localizedCatalogModels = localizeDemoContent(integratedLocalServiceCatalogModels, locale);
  const grouped = new Map<
    string,
    {
      id: string;
      slug: string;
      name?: string;
      description?: string;
      shortDescription?: string | null;
      coverImage?: string;
      models: Array<(typeof integratedLocalServiceCatalogModels)[number]>;
    }
  >();

  for (const model of localizedCatalogModels) {
    const categorySlug = resolveCatalogSectorSlug(model.category.slug) ?? model.category.slug;

    if (!aliases.includes(categorySlug) && !aliases.includes(model.category.slug)) {
      continue;
    }

    const existing = grouped.get(categorySlug);
    const fallbackMeta =
      demoCatalogCategories.find((category) => {
        const normalizedCategorySlug = resolveCatalogSectorSlug(category.slug) ?? category.slug;
        return normalizedCategorySlug === categorySlug || category.slug === categorySlug;
      }) ?? null;

    if (!existing) {
      grouped.set(categorySlug, {
        id: fallbackMeta?.id ?? `local-services-${categorySlug}`,
        slug: categorySlug,
        name: fallbackMeta?.name,
        description: fallbackMeta?.description,
        shortDescription: fallbackMeta?.shortDescription,
        coverImage: fallbackMeta?.coverImage ?? model.coverImage,
        models: [model]
      });
      continue;
    }

    if (!existing.models.some((item) => item.slug === model.slug)) {
      existing.models.push(model);
    }
  }

  return [...grouped.values()].map((category) => ({
    ...category,
    models: category.models.map((model) => ({
      ...model,
      demoPage: { slug: model.slug }
    }))
  }));
}

function attachCatalogFallbackDemoPages<
  T extends {
    models: Array<{
      slug: string;
      demoPage?: { slug: string } | null;
    }>;
  }
>(category: T): T {
  return {
    ...category,
    models: category.models.map((model) => {
      if (model.demoPage?.slug) {
        return model;
      }

      const fallbackDemo = getCatalogDbFallbackDemoByModelSlug(model.slug);

      if (!fallbackDemo) {
        return model;
      }

      return {
        ...model,
        demoPage: {
          slug: fallbackDemo.page.slug
        }
      };
    })
  };
}

export const getCatalogCategories = cache(async (locale: Locale = "es") =>
  mergeSpecialCatalogCategoryCounts(
    mergeCatalogSectorRecords(
      [
        ...(await withDatabaseFallback(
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
        )),
        ...buildLocalServiceCategorySummaryRecords(locale)
      ] as never,
      locale
    )
  )
);

export const getCatalogCategoryBySlug = cache(async (slug: string, locale: Locale = "es") => {
  const aliases = getCatalogSectorAliases(slug);
  const category = await withDatabaseFallback(
    () =>
      prisma.catalogCategory.findMany({
        where: {
          slug: { in: aliases },
          status: "PUBLISHED",
          deletedAt: null
        },
        include: {
          models: {
            where: { status: "PUBLISHED", deletedAt: null },
            include: { demoPage: true },
            orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
          }
        },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
      }),
    (() => {
      const fallbackCategories = demoCatalogCategories.filter((item) => {
        const normalizedCategorySlug = resolveCatalogSectorSlug(item.slug) ?? item.slug;
        return aliases.includes(item.slug) || aliases.includes(normalizedCategorySlug);
      });

      if (!fallbackCategories.length) {
        return null;
      }

      return fallbackCategories.map((fallbackCategory) => ({
        ...fallbackCategory,
        models: demoCatalogModels
          .filter((model) => {
            const normalizedModelCategorySlug = resolveCatalogSectorSlug(model.category.slug) ?? model.category.slug;
            return model.category.slug === fallbackCategory.slug || normalizedModelCategorySlug === fallbackCategory.slug;
          })
          .map((model) => ({
            ...localizeDemoContent(model, locale),
            demoPage: localizeDemoContent(
              demoDemoPages.find((page) => page.modelId === model.id) ?? null,
              locale
            )
          }))
      })) as never;
    })()
  );

  const mergedCategory = Array.isArray(category)
    ? mergeCatalogSectorRecords([
        ...(category as never),
        ...buildLocalServiceDetailedCategoryRecords(aliases, locale)
      ] as never, locale)[0]
    : category;

  if (!mergedCategory) {
    const specialCategory = getSpecialCatalogCategoryBySlug(slug);

    if (!specialCategory) {
      return null;
    }

    return localizeDemoContent(
      applyCatalogSectorTaxonomy({
        ...specialCategory,
        models: getSpecialCatalogModelsForCategory(slug)
      }, locale),
      locale
    );
  }

  return localizeDemoContent(
    attachCatalogFallbackDemoPages(mergeSpecialCatalogModels(mergedCategory as never)),
    locale
  );
});

export const getDemoPageBySlug = cache(async (slug: string) => {
  const demo = await withDatabaseFallback(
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
  );

  if (demo) {
    return demo;
  }

  return (getCatalogDbFallbackDemoBySlug(slug)?.page ?? null) as never;
});

export const getDemoPageEntries = cache(async () => {
  const entries = await withDatabaseFallback(
    () =>
      prisma.demoPage.findMany({
        where: { status: "PUBLISHED", deletedAt: null },
        select: {
          slug: true,
          updatedAt: true,
          sector: true,
          model: {
            select: {
              category: {
                select: {
                  slug: true
                }
              }
            }
          }
        },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
      }),
    demoDemoPages.map((page) => ({
      slug: page.slug,
      updatedAt: new Date(),
      sector: page.sector,
      model: {
        category: {
          slug: demoCatalogModels.find((model) => model.id === page.modelId)?.category.slug ?? ""
        }
      }
    })) as never
  );

  const mergedEntries = [...entries];

  for (const demo of getAllCatalogSpecialDemos()) {
    if (!mergedEntries.some((entry) => entry.slug === demo.slug)) {
      mergedEntries.unshift({
        slug: demo.slug,
        updatedAt: new Date(),
        sector: demo.pageMeta.sector,
        model: {
          category: {
            slug: demo.categorySlug
          }
        }
      });
    }
  }

  for (const demo of getCatalogDbFallbackDemoEntries()) {
    if (!mergedEntries.some((entry) => entry.slug === demo.slug)) {
      mergedEntries.unshift(demo as never);
    }
  }

  return mergedEntries;
});

export const getAdminDashboardData = cache(async () => {
  const emptyState = {
    metrics: [
      { label: "Servicios activos", value: "0" },
      { label: "Modelos catalogo", value: "0" },
      { label: "Leads registrados", value: "0" },
      { label: "Reuniones", value: "0" },
      { label: "Presupuestos", value: "0" },
      { label: "Mensajes", value: "0" }
    ],
    recentLogs: [],
    isDegraded: true
  };

  if (!(await isDatabaseReady())) {
    return emptyState;
  }

  try {
    const [services, catalogModels, leads, clientUsers, contracts, meetings, quotes, messages, recentLogs] = await Promise.all([
      prisma.service.count({ where: { deletedAt: null } }),
      prisma.catalogModel.count({ where: { deletedAt: null } }),
      prisma.lead.findMany({
        where: { deletedAt: null },
        select: { email: true }
      }),
      prisma.user.findMany({
        where: { role: UserRole.CLIENT },
        select: { email: true }
      }),
      prisma.contractRequest.findMany({
        select: { email: true }
      }),
      prisma.meetingBooking.count(),
      prisma.quoteRequest.count(),
      prisma.contactMessage.count(),
      prisma.auditLog.findMany({
        take: 6,
        orderBy: { createdAt: "desc" },
        include: { actor: true }
      })
    ]);

    const visibleLeads = filterConvertedLeads(
      leads,
      [...clientUsers.map((user) => user.email), ...contracts.map((contract) => contract.email)]
    );

    return {
      metrics: [
        { label: "Servicios activos", value: services.toString() },
        { label: "Modelos catalogo", value: catalogModels.toString() },
        { label: "Leads registrados", value: visibleLeads.length.toString() },
        { label: "Reuniones", value: meetings.toString() },
        { label: "Presupuestos", value: quotes.toString() },
        { label: "Mensajes", value: messages.toString() }
      ],
      recentLogs,
      isDegraded: false
    };
  } catch {
    return emptyState;
  }
});

export const getAdminCollections = cache(async () => {
  const emptyCollections = {
    categories: [],
    services: [],
    faqs: [],
    leads: [],
    messages: [],
    quotes: [],
    meetings: [],
    availabilityRules: [],
    files: [],
    settings: [],
    seoEntries: [],
    catalogCategories: [],
    catalogModels: [],
    demoPages: [],
    admins: [],
    auditLogs: [],
    pages: [],
    isDegraded: true
  };

  if (!(await isDatabaseReady())) {
    return emptyCollections;
  }

  try {
    const [
      categories,
      services,
      faqs,
      leads,
      clientUsers,
      contracts,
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
      prisma.fAQ.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.lead.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.user.findMany({
        where: { role: UserRole.CLIENT },
        select: { email: true }
      }),
      prisma.contractRequest.findMany({
        select: { email: true }
      }),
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
      prisma.user.findMany({
        where: { role: "ADMIN" },
        orderBy: { createdAt: "asc" }
      }),
      prisma.auditLog.findMany({
        include: { actor: true },
        orderBy: { createdAt: "desc" },
        take: 24
      }),
      prisma.publicPage.findMany({ orderBy: { sortOrder: "asc" } })
    ]);

    const visibleLeads = filterConvertedLeads(
      leads,
      [...clientUsers.map((user) => user.email), ...contracts.map((contract) => contract.email)]
    );

    return mergeSpecialAdminCatalogData({
      categories,
      services,
      faqs,
      leads: visibleLeads,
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
      pages,
      isDegraded: false
    });
  } catch {
    return emptyCollections;
  }
});

function buildAdminUserSearchWhere(query?: string) {
  const search = query?.trim();

  if (!search) {
    return undefined;
  }

  return {
    OR: [
      { id: { contains: search, mode: "insensitive" as const } },
      { name: { contains: search, mode: "insensitive" as const } },
      { email: { contains: search, mode: "insensitive" as const } },
      { username: { contains: search, mode: "insensitive" as const } },
      { companyName: { contains: search, mode: "insensitive" as const } },
      { phone: { contains: search, mode: "insensitive" as const } }
    ]
  };
}

export const getAdminUsers = cache(async (query?: string) => {
  const where = buildAdminUserSearchWhere(query);

  return withDatabaseFallback(
    async () => {
      const [users, adminCount, totalUsers] = await Promise.all([
        prisma.user.findMany({
          where,
          orderBy: [{ role: "asc" }, { createdAt: "desc" }],
          select: {
            id: true,
            name: true,
            email: true,
            username: true,
            role: true,
            companyName: true,
            phone: true,
            createdAt: true,
            updatedAt: true,
            emailVerified: true,
            passwordHash: true,
            accessInvites: {
              select: {
                id: true,
                email: true,
                createdAt: true,
                expiresAt: true,
                sentAt: true,
                acceptedAt: true
              },
              orderBy: {
                createdAt: "desc"
              },
              take: 1
            },
            _count: {
              select: {
                projects: true,
                subscriptions: true,
                invoices: true,
                accessInvites: true
              }
            }
          }
        }),
        prisma.user.count({
          where: {
            role: UserRole.ADMIN
          }
        }),
        prisma.user.count()
      ]);

      return {
        users: users.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          username: user.username,
          role: user.role,
          companyName: user.companyName,
          phone: user.phone,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          emailVerified: user.emailVerified,
          hasPassword: Boolean(user.passwordHash),
          latestAccessInvite: user.accessInvites[0] ?? null,
          counts: user._count
        })),
        adminCount,
        totalUsers
      };
    },
    {
      users: [],
      adminCount: 0,
      totalUsers: 0
    } as never
  );
});

export const getAdminUserCounts = cache(async () =>
  withDatabaseFallback(
    async () => {
      const [adminCount, totalUsers] = await Promise.all([
        prisma.user.count({
          where: {
            role: UserRole.ADMIN
          }
        }),
        prisma.user.count()
      ]);

      return {
        adminCount,
        totalUsers
      };
    },
    {
      adminCount: 0,
      totalUsers: 0
    } as never
  )
);

export const getAdminUserById = cache(async (userId: string) =>
  withDatabaseFallback(
    async () => {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          username: true,
          role: true,
          companyName: true,
          phone: true,
          taxId: true,
          createdAt: true,
          updatedAt: true,
          emailVerified: true,
          passwordHash: true,
          accessInvites: {
            select: {
              id: true,
              email: true,
              createdAt: true,
              expiresAt: true,
              sentAt: true,
              acceptedAt: true
            },
            orderBy: {
              createdAt: "desc"
            },
            take: 1
          },
          clientProfile: {
            select: {
              billingAddress: true,
              companyLegalName: true,
              vatNumber: true
            }
          },
          _count: {
            select: {
              projects: true,
              subscriptions: true,
              invoices: true,
              accessInvites: true,
              sessions: true
            }
          }
        }
      });

      if (!user) {
        return null;
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
        role: user.role,
        companyName: user.companyName,
        phone: user.phone,
        taxId: user.taxId,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        emailVerified: user.emailVerified,
        hasPassword: Boolean(user.passwordHash),
        latestAccessInvite: user.accessInvites[0] ?? null,
        clientProfile: user.clientProfile,
        counts: user._count
      };
    },
    null as never
  )
);
