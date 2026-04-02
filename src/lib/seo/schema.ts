import { absoluteUrl, getSiteUrl } from "@/lib/marketing/metadata";
import { getPublicPhone, siteConfig } from "@/lib/constants/site";

type SchemaNode = Record<string, unknown>;

type BreadcrumbInput = {
  name: string;
  path: string;
};

type FaqSchemaInput = {
  question: string;
  answer: string;
};

type ServiceSchemaInput = {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
};

const organizationId = `${getSiteUrl()}#organization`;
const websiteId = `${getSiteUrl()}#website`;

function normalizePath(path: string) {
  return path.split("#")[0]?.split("?")[0] || "/";
}

export function buildSchemaGraph(...nodes: Array<SchemaNode | null | undefined>) {
  const graph = nodes.filter((node): node is SchemaNode => Boolean(node));

  if (!graph.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
}

export function buildOrganizationSchema() {
  const phone = getPublicPhone();

  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: getSiteUrl(),
    logo: absoluteUrl("/logo.png"),
    email: siteConfig.email,
    ...(phone
      ? {
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer support",
              telephone: phone,
              email: siteConfig.email
            }
          ]
        }
      : {})
  } satisfies SchemaNode;
}

export function buildWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: getSiteUrl(),
    name: siteConfig.name,
    inLanguage: ["es-ES", "en"],
    publisher: {
      "@id": organizationId
    }
  } satisfies SchemaNode;
}

export function buildBreadcrumbSchema(items: BreadcrumbInput[]) {
  if (!items.length) {
    return null;
  }

  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(normalizePath(item.path))
    }))
  } satisfies SchemaNode;
}

export function buildFaqSchema(items: FaqSchemaInput[]) {
  if (!items.length) {
    return null;
  }

  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  } satisfies SchemaNode;
}

export function buildServiceSchemas(items: ServiceSchemaInput[]) {
  return items.map(
    (item) =>
      ({
        "@type": "Service",
        name: item.name,
        description: item.description,
        url: absoluteUrl(item.path),
        provider: {
          "@id": organizationId
        },
        ...(item.serviceType ? { serviceType: item.serviceType } : {})
      }) satisfies SchemaNode
  );
}
