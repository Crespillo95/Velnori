export type PremiumPersonalBrandDemoDefinition = {
  slug: string;
  serviceSlug: string;
  demoTitle: string;
  demoDescription: string;
  quoteHref: string;
  backHref: string;
  pageMeta: {
    businessName: string;
    sector: string;
    styleVariant: string;
    tagline: string;
    intro: string;
    heroImage: string;
    primaryCta: string;
    secondaryCta: string;
  };
  navigation: Array<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    metrics: Array<{ value: string; label: string }>;
  };
  bio: {
    eyebrow: string;
    heading: string;
    body: string;
    image: string;
    highlights: string[];
  };
  expertise: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; note: string }>;
  };
  proof: {
    eyebrow: string;
    heading: string;
    body: string;
    indicators: string[];
    testimonials: Array<{ quote: string; author: string; role: string }>;
    media: Array<{ label: string; note: string }>;
  };
  insights: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; category: string; summary: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
    details: Array<{ label: string; value: string }>;
  };
};

export const premiumPersonalBrandDemo: PremiumPersonalBrandDemoDefinition = {
  slug: "web-marca-personal",
  serviceSlug: "web-marca-personal",
  demoTitle: "Premium Personal Brand Demo",
  demoDescription:
    "Personal brand website demo for founders, consultants, and public-facing advisors with premium positioning, editorial hierarchy, proof, insights, and a clean booking path.",
  quoteHref: "/quote?demo=web-marca-personal",
  backHref: "/catalogo",
  pageMeta: {
    businessName: "Elena Varela",
    sector: "Founder advisor and strategic consultant",
    styleVariant: "Private advisory personal brand",
    tagline: "A personal brand website for experts whose reputation, clarity, and trust need to convert before the first call.",
    intro:
      "Elena Varela is positioned as a founder advisor and strategic consultant for leadership teams navigating positioning, growth, and high-stakes decisions. The site presents authority and personality together, without drifting into influencer aesthetics or generic coaching language.",
    heroImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1800&q=80",
    primaryCta: "Solicitar una llamada estrategica",
    secondaryCta: "Ver areas de expertise"
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Proof", href: "#proof" },
    { label: "Insights", href: "#insights" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Independent strategic advisor",
    title: "Clear thinking, senior perspective, and a personal brand that feels credible before it feels visible.",
    statement: "This demo sells authority and personality together: premium enough for executive audiences, approachable enough to feel human and direct.",
    description:
      "The Aurum-style benchmark influence is interpreted here as calm exclusivity, selective credibility, and editorial control. The page feels personal, but never casual; confident, but never performative.",
    badges: ["Founder advisory", "Board-facing positioning", "Selective client work", "Private strategy sessions"],
    metrics: [
      { value: "15+", label: "Years advising leadership teams and founder-led companies" },
      { value: "80+", label: "Executive sessions, workshops, and strategic engagements delivered" },
      { value: "1:1", label: "Direct advisory model from first inquiry to scoped engagement" }
    ]
  },
  bio: {
    eyebrow: "About and bio",
    heading: "The about section introduces the person behind the expertise without flattening the brand into a resume page.",
    body:
      "The goal is not to list every credential. It is to frame the advisor clearly: who she helps, how she thinks, and why senior clients trust her in moments that need judgment rather than noise.",
    image:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1800&q=80",
    highlights: [
      "Former operator turned strategic advisor for founder-led and investor-backed businesses",
      "Known for clarifying positioning, commercial focus, and executive communication",
      "Preferred by clients who need direct thinking, calm delivery, and a more mature public presence"
    ]
  },
  expertise: {
    eyebrow: "Expertise and services",
    heading: "Services are framed as advisory offers, not generic coach packages or vague consulting umbrellas.",
    body:
      "The service structure stays tight and premium. Each area sounds credible to a senior buyer and clear enough for a first decision-maker scan.",
    items: [
      {
        title: "Strategic positioning",
        body: "For founders, experts, and leadership teams who need sharper language, better category framing, and a more coherent public narrative.",
        note: "Used when reputation and perception are lagging behind the actual level of work."
      },
      {
        title: "Executive advisory sessions",
        body: "Focused sessions for high-leverage decisions around offers, messaging, visibility, and commercial direction.",
        note: "Designed to feel direct and senior-led rather than templated or overly process-driven."
      },
      {
        title: "Thought leadership architecture",
        body: "A clearer system for how expertise becomes content, authority, and client trust across the website and selected channels.",
        note: "Helpful when the expert has substance but the public expression still feels fragmented."
      }
    ]
  },
  proof: {
    eyebrow: "Results, proof, and trust",
    heading: "Authority is reinforced through signal quality: outcomes, selected recognition, and client language that sounds real.",
    body:
      "This section avoids performance-marketing theatrics. It uses precise indicators, trusted mentions, and testimonials that feel like executive feedback, not empty praise.",
    indicators: [
      "Trusted by founder-led firms, private operators, and advisory boutiques",
      "Used for positioning resets, offer clarification, and executive communication work",
      "Structured for higher-trust inquiries rather than high-volume lead capture",
      "Ideal for experts whose work depends on judgment and perceived level"
    ],
    testimonials: [
      {
        quote:
          "The site now sounds like Elena in the room: clear, thoughtful, senior, and easy to trust. The difference in inquiry quality was immediate.",
        author: "Maria Santos",
        role: "Founder, premium services platform"
      },
      {
        quote:
          "It finally feels like a serious advisory presence, not a collection of generic personal brand pages. The framing is stronger and the next step is much clearer.",
        author: "Javier Nunez",
        role: "Managing director, growth advisory firm"
      }
    ],
    media: [
      { label: "Guest lecturer", note: "Founder programs and strategic communication intensives" },
      { label: "Podcast guest", note: "Leadership, positioning, and category clarity" },
      { label: "Press commentary", note: "Selected quotes on brand, growth, and decision-making" }
    ]
  },
  insights: {
    eyebrow: "Content and insights",
    heading: "Insights previews show that the personal brand has depth, not just polished positioning.",
    body:
      "The content layer supports trust by showing how the expert thinks. It is presented like a curated editorial shelf rather than an endless blog grid.",
    items: [
      {
        category: "Positioning note",
        title: "Why most personal brands feel visible before they feel credible",
        summary: "A short insight on the difference between content visibility and real strategic authority."
      },
      {
        category: "Advisory memo",
        title: "How founders lose clarity when the offer expands faster than the narrative",
        summary: "A practical view on why growth often outpaces the explanation of what a company actually does."
      },
      {
        category: "Executive reflection",
        title: "When a website should stop explaining everything and start filtering harder",
        summary: "An editorial preview on using the website as a signal of level rather than a dumping ground for information."
      }
    ]
  },
  contact: {
    eyebrow: "Booking and inquiry",
    heading: "The final CTA invites a private conversation with the same trust and control as the rest of the page.",
    body:
      "The contact block is designed to work cleanly on mobile and desktop, with CTA visibility that stays strong without feeling aggressive. The next step feels selective, premium, and easy to take.",
    bullets: [
      "Private strategy call or advisory inquiry",
      "Clear fit review before scope is proposed",
      "Built for premium services, founder brands, and trusted expert positioning"
    ],
    details: [
      { label: "Best fit", value: "Founders, consultants, advisors, and public-facing specialists" },
      { label: "Primary action", value: "Book a private strategy call or request a scoped advisory brief" },
      { label: "Tone", value: "Premium, direct, editorial, and intentionally not influencer-led" }
    ]
  }
};
