import type { PortalInvoice, PortalSubscription } from "@/lib/portal/types";

export type BillingSnapshot = {
  source: "stored" | "mock";
  subscription: PortalSubscription | null;
  invoices: PortalInvoice[];
  manageUrl: string | null;
};

export function isStripeBillingConfigured() {
  return Boolean(
    process.env.STRIPE_SECRET_KEY?.trim() &&
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim()
  );
}

export function getBillingPortalUrl(subscription: PortalSubscription | null) {
  if (subscription?.manageBillingUrl) {
    return subscription.manageBillingUrl;
  }

  return "/contact?intent=portal-billing";
}

export function buildBillingSnapshot(
  subscription: PortalSubscription | null,
  invoices: PortalInvoice[]
): BillingSnapshot {
  return {
    source: isStripeBillingConfigured() ? "stored" : "mock",
    subscription,
    invoices,
    manageUrl: getBillingPortalUrl(subscription)
  };
}
