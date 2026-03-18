export function isSafeHttpUrl(value: string, { allowRelative = false } = {}) {
  const trimmed = value.trim();

  if (!trimmed) {
    return false;
  }

  if (allowRelative && trimmed.startsWith("/")) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
