export type PublicMetric = {
  label: string;
  value: string;
};

export function hasMeaningfulPublicCount(value: number | null | undefined): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

export function hasCatalogInventory(categoryCount: number, modelCount: number) {
  return hasMeaningfulPublicCount(categoryCount) && hasMeaningfulPublicCount(modelCount);
}

export function buildPublicMetric(label: string, value: number, suffix = ""): PublicMetric | null {
  if (!hasMeaningfulPublicCount(value)) {
    return null;
  }

  return {
    label,
    value: `${value}${suffix}`
  };
}
