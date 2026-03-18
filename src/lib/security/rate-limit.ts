import { headers } from "next/headers";

type RateLimitBucket = {
  count: number;
  resetAt: number;
};

declare global {
  // eslint-disable-next-line no-var
  var __velnoriRateLimitStore: Map<string, RateLimitBucket> | undefined;
}

const rateLimitStore = globalThis.__velnoriRateLimitStore ?? new Map<string, RateLimitBucket>();

if (!globalThis.__velnoriRateLimitStore) {
  globalThis.__velnoriRateLimitStore = rateLimitStore;
}

function cleanupExpiredBuckets(now: number) {
  for (const [key, bucket] of rateLimitStore.entries()) {
    if (bucket.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
}

export function getClientAddressFromHeaders(headerStore: Pick<Headers, "get">) {
  const forwardedFor = headerStore.get("x-forwarded-for");

  if (forwardedFor) {
    const candidate = forwardedFor
      .split(",")
      .map((value) => value.trim())
      .find(Boolean);

    if (candidate) {
      return candidate;
    }
  }

  const realIp = headerStore.get("x-real-ip")?.trim();

  if (realIp) {
    return realIp;
  }

  const forwarded = headerStore.get("forwarded");

  if (forwarded) {
    const match = forwarded.match(/for="?([^;,\s"]+)/i);

    if (match?.[1]) {
      return match[1];
    }
  }

  return "unknown";
}

export async function getClientAddress() {
  const headerStore = await headers();
  return getClientAddressFromHeaders(headerStore);
}

export function checkRateLimit({
  bucket,
  key,
  limit,
  windowMs
}: {
  bucket: string;
  key: string;
  limit: number;
  windowMs: number;
}) {
  const now = Date.now();
  cleanupExpiredBuckets(now);

  const storeKey = `${bucket}:${key}`;
  const current = rateLimitStore.get(storeKey);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(storeKey, {
      count: 1,
      resetAt: now + windowMs
    });

    return {
      allowed: true,
      retryAfterSeconds: Math.ceil(windowMs / 1000)
    };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000))
    };
  }

  current.count += 1;
  rateLimitStore.set(storeKey, current);

  return {
    allowed: true,
    retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000))
  };
}
