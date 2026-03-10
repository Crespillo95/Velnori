export type DemoLayoutArchetype =
  | "editorial-luxury"
  | "local-conversion"
  | "professional-trust"
  | "visual-showcase"
  | "premium-service";

export type DemoBlock =
  | {
      type: "menu-showcase";
      title: string;
      items: Array<{ name: string; detail: string; price?: string }>;
    }
  | {
      type: "doctor-profiles";
      title: string;
      profiles: Array<{ name: string; role: string; blurb: string }>;
    }
  | {
      type: "coverage-map";
      title: string;
      areas: string[];
      emergencyLabel?: string;
    }
  | {
      type: "trust-bar";
      items: string[];
    }
  | {
      type: "gallery-masonry";
      title: string;
      images: Array<{ src: string; caption?: string }>;
    }
  | {
      type: "sticky-process";
      title: string;
      steps: Array<{ title: string; body: string }>;
    }
  | {
      type: "practice-areas";
      title: string;
      items: Array<{ name: string; body: string }>;
    }
  | {
      type: "service-columns";
      title: string;
      items: Array<{ name: string; body: string }>;
    }
  | {
      type: "before-after";
      title: string;
      items: Array<{ before: string; after: string; caption: string }>;
    }
  | {
      type: "testimonial-carousel";
      title: string;
      items: Array<{ quote: string; author: string }>;
    }
  | {
      type: "booking-panel";
      title: string;
      body: string;
      bullets: string[];
    }
  | {
      type: "cta-floating";
      title: string;
      body: string;
      cta: string;
    }
  | {
      type: "metrics-band";
      items: string[];
    };

export type DemoPageRecord = {
  slug: string;
  businessName: string;
  sector: string;
  styleVariant: string;
  layoutArchetype: DemoLayoutArchetype;
  interactionProfile: string;
  ctaMode: string;
  navigationMode: string;
  tagline: string;
  intro: string;
  heroImage: string;
  theme: string;
  sections: unknown;
  primaryCta: string;
  secondaryCta?: string | null;
  model?: {
    name: string;
    category?: { slug: string; name: string } | null;
  } | null;
};
