export type PremiumCorporateDemoDefinition = {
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
    spotlight: Array<{ label: string; title: string; body: string }>;
  };
  positioning: {
    eyebrow: string;
    heading: string;
    body: string;
    pillars: Array<{ title: string; body: string }>;
  };
  services: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; note: string }>;
  };
  proof: {
    eyebrow: string;
    heading: string;
    body: string;
    cases: Array<{ sector: string; title: string; summary: string; outcome: string }>;
  };
  method: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: Array<{ step: string; title: string; body: string }>;
  };
  trust: {
    eyebrow: string;
    heading: string;
    body: string;
    indicators: string[];
    testimonials: Array<{ quote: string; author: string; role: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    details: Array<{ label: string; value: string }>;
    bullets: string[];
  };
};

export const premiumCorporateDemo: PremiumCorporateDemoDefinition = {
  slug: "web-corporativa-premium",
  serviceSlug: "web-corporativa-premium",
  demoTitle: "Premium Corporate Advisory Demo",
  demoDescription:
    "Corporate website demo for boutique consulting, strategic advisory, and high-trust professional firms with an editorial luxury tone and invitation-led conversion path.",
  quoteHref: "/quote?demo=web-corporativa-premium",
  backHref: "/catalogo",
  pageMeta: {
    businessName: "Velmora Strategic Advisory",
    sector: "Strategy and transformation advisory",
    styleVariant: "Private-collective corporate editorial",
    tagline: "A premium corporate website for advisory firms that sell judgment, clarity, and senior-level involvement.",
    intro:
      "Velmora Strategic Advisory is presented as a boutique firm for executive teams, founders, and investor-backed companies that need sharper positioning, clearer strategic decisions, and a more credible front-facing presence.",
    heroImage:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80",
    primaryCta: "Solicitar una consulta privada",
    secondaryCta: "Ver mandatos seleccionados"
  },
  navigation: [
    { label: "Positioning", href: "#positioning" },
    { label: "Services", href: "#services" },
    { label: "Proof", href: "#proof" },
    { label: "Method", href: "#method" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Independent strategic counsel",
    title: "Strategy, positioning, and transformation guidance for firms that need senior-level clarity.",
    statement: "Designed to feel less like a consultancy brochure and more like a private advisory house with a clear point of view.",
    description:
      "The page structure prioritizes authority, service clarity, discreet proof, and invitation-led contact. The tone is calm, premium, and exacting rather than sales-heavy or SaaS-like.",
    badges: ["Partner-led engagements", "Selective client roster", "Cross-market mandates", "Executive-ready communication"],
    metrics: [
      { value: "12", label: "Core client relationships kept active per year" },
      { value: "3-6", label: "Weeks for strategic diagnostic and direction" },
      { value: "Senior", label: "Team involvement from first conversation" }
    ],
    spotlight: [
      {
        label: "What this demo sells",
        title: "Credibility before the first meeting",
        body: "The hero establishes tone, positioning, and next step immediately, so the visitor understands the level of firm they are dealing with."
      },
      {
        label: "Why it feels premium",
        title: "Editorial spacing and restrained composition",
        body: "Large typography, controlled contrast, and business-led copy give the page luxury-business energy without turning it into fashion branding."
      }
    ]
  },
  positioning: {
    eyebrow: "Firm overview",
    heading: "A boutique advisory presence built for boards, leadership teams, and high-stakes conversations.",
    body:
      "This section clarifies where the firm sits in the market: not a volume consultancy, not a generic agency, and not a cold SaaS operator. The message is about judgment, selectivity, and strategic precision.",
    pillars: [
      {
        title: "Position first",
        body: "The website frames the firm as a senior-level partner with a defined point of view, not as a broad service menu trying to be everything."
      },
      {
        title: "Commercial clarity",
        body: "Offer language is sharp enough for decision-makers to understand what the firm actually does and when it makes sense to start a conversation."
      },
      {
        title: "Refined trust",
        body: "Proof is present but discreet. The page avoids loud growth claims and instead uses strong layout, selected mandates, and executive framing."
      }
    ]
  },
  services: {
    eyebrow: "Core services",
    heading: "The offer is structured around strategic decisions, market positioning, and operational direction.",
    body:
      "A premium corporate demo should show that the firm is disciplined about scope. The services are clear, high-value, and designed for businesses that need guidance rather than outsourced chaos.",
    items: [
      {
        title: "Strategic positioning",
        body: "For firms that have outgrown their current narrative and need sharper market language, clearer category framing, and a more credible commercial posture.",
        note: "Used when the issue is not effort, but market perception and strategic clarity."
      },
      {
        title: "Growth architecture",
        body: "For leadership teams that need to connect business model, offer structure, and go-to-market decisions into a tighter operating direction.",
        note: "Built for companies where growth friction comes from strategic misalignment, not just marketing execution."
      },
      {
        title: "Transformation counsel",
        body: "For moments of change: restructuring, new leadership phases, investor pressure, or category expansion where messaging and execution both need stronger direction.",
        note: "Presented as senior advisory, not a production retainer dressed up as strategy."
      }
    ]
  },
  proof: {
    eyebrow: "Selected proof",
    heading: "Proof blocks are curated like mandates, not case-study clutter.",
    body:
      "The visitor gets enough evidence to trust the firm without being buried under long decks. Each proof card signals context, strategic involvement, and business outcome with disciplined restraint.",
    cases: [
      {
        sector: "Industrial group",
        title: "Repositioning for a multi-market leadership team",
        summary: "Clarified how the group explained capability, international footprint, and board-level value after a phase of fragmented growth.",
        outcome: "Sharper commercial narrative and a more executive-facing digital presence."
      },
      {
        sector: "Private services platform",
        title: "Offer and market architecture for a premium expansion phase",
        summary: "Refined service lines, decision-maker messaging, and the public-facing structure used in investor and client conversations.",
        outcome: "Higher perceived maturity and clearer offer navigation for senior buyers."
      },
      {
        sector: "Founder-led advisory firm",
        title: "From specialist practice to boutique strategic house",
        summary: "Reset the firm’s language, digital posture, and client-entry path to reflect its actual level of involvement and ticket size.",
        outcome: "Better-fit inquiries and a more premium market read from the first interaction."
      }
    ]
  },
  method: {
    eyebrow: "Way of working",
    heading: "A restrained four-step method keeps the firm precise, premium, and easy to trust.",
    body:
      "The process is presented with the same tone as the rest of the site: no inflated framework naming, no consultant theatre, and no noise. Just a credible sequence for how the work actually moves.",
    steps: [
      {
        step: "01",
        title: "Strategic diagnostic",
        body: "Leadership context, market reality, offer friction, and decision pressure are reviewed before any positioning recommendation is made."
      },
      {
        step: "02",
        title: "Direction and framing",
        body: "The firm defines the posture, narrative, and commercial structure that should guide both messaging and future execution."
      },
      {
        step: "03",
        title: "Executive alignment",
        body: "Recommendations are shaped for leadership use, not just marketing visibility, so the strategic logic can survive internal scrutiny."
      },
      {
        step: "04",
        title: "Launch and refinement",
        body: "The digital surface, internal assets, and next-step conversations are aligned into a cleaner and more credible market presence."
      }
    ]
  },
  trust: {
    eyebrow: "Trust and signals",
    heading: "Trust is earned through signal quality, not noisy decoration.",
    body:
      "This section combines discreet trust indicators with short testimonials that sound like executive feedback rather than agency praise. The tone stays senior, specific, and measured.",
    indicators: [
      "Senior-led delivery from the first call",
      "Advisory scope defined before execution work expands",
      "Suitable for founder-led, board-facing, and investor-backed environments",
      "Built to support premium proposals, meetings, and private introductions"
    ],
    testimonials: [
      {
        quote:
          "The difference was not only visual. The site finally explained our level of thinking in a way that matched the conversations we wanted to be having.",
        author: "Clara Méndez",
        role: "Managing Partner, continental advisory group"
      },
      {
        quote:
          "It feels like a firm with standards now. More selective, more coherent, and far easier for senior prospects to understand at a glance.",
        author: "Rafael Serrano",
        role: "Founder, strategic operations boutique"
      }
    ]
  },
  contact: {
    eyebrow: "Contact CTA",
    heading: "The final section invites a private conversation instead of a generic lead form.",
    body:
      "A premium corporate site should close calmly. The visitor understands who the work is for, how the firm operates, and what the next step looks like before being asked to get in touch.",
    details: [
      { label: "Format", value: "Private consultation or scoped diagnostic" },
      { label: "Response", value: "Within one business day" },
      { label: "Best fit", value: "Leadership teams, founders, investor-backed firms" }
    ],
    bullets: [
      "Initial brief reviewed by a senior lead",
      "Conversation structured around mandate fit, not generic discovery",
      "Clear recommendation on scope, direction, and next step"
    ]
  }
};
