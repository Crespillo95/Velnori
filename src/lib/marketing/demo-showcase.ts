export type DemoShowcaseItem = {
  id: string;
  slug: string;
  title: string;
  sector: string;
  sectorSlug: string;
  description: string;
  image: string;
  href: string;
  badge?: string | null;
  ctaLabel?: string | null;
};

function normalizeWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function trimCopy(value: string, maxLength: number) {
  const normalized = normalizeWhitespace(value);

  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}

export function buildDemoShowcaseDescription(primary?: string | null, fallback?: string | null) {
  const source = primary?.trim() ? primary : fallback?.trim() ? fallback : "Demo activa lista para explorar.";
  return trimCopy(source, 118);
}

export function buildDemoShowcaseBadge(label?: string | null) {
  if (!label?.trim()) {
    return null;
  }

  return trimCopy(label, 28);
}

export function formatDemoSectorLabel(label: string) {
  const normalized = normalizeWhitespace(label);

  if (!normalized) {
    return "Sector";
  }

  if (/[A-Z]/.test(normalized) || normalized.includes(" ") || normalized.includes("/")) {
    return normalized;
  }

  return normalized
    .split(/[-_]/g)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}
