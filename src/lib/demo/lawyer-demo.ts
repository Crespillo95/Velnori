type LawyerDemoPalette = {
  bg: string;
  bgSoft: string;
  bgElevated: string;
  panel: string;
  panelSoft: string;
  line: string;
  lineStrong: string;
  ink: string;
  muted: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  accentGlow: string;
  ctaInk: string;
};

type LawyerPracticeArea = {
  label: string;
  title: string;
  body: string;
  note: string;
};

type LawyerApproachPillar = {
  title: string;
  body: string;
};

type LawyerHighlight = {
  label: string;
  title: string;
  body: string;
  outcome: string;
};

type LawyerPartner = {
  initials: string;
  name: string;
  role: string;
  body: string;
  specialties: string[];
};

type LawyerTestimonial = {
  quote: string;
  author: string;
  role: string;
};

type LawyerContactDetail = {
  label: string;
  value: string;
  href?: string;
};

export type LawyerDemoDefinition = {
  kind: "premium-lawyer";
  slug: string;
  identifier: string;
  demoTitle: string;
  demoDescription: string;
  categoryId: string;
  categorySlug: string;
  quoteHref: string;
  backHref: string;
  model: {
    id: string;
    name: string;
    slug: string;
    subtitle: string;
    description: string;
    visualStyle: string;
    thumbnailImage: string;
    coverImage: string;
    features: string[];
    ctaLabel: string;
  };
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
  palette: LawyerDemoPalette;
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    image: string;
    spotlight: Array<{ label: string; title: string; body: string }>;
  };
  practiceAreas: {
    eyebrow: string;
    heading: string;
    body: string;
    items: LawyerPracticeArea[];
  };
  approach: {
    eyebrow: string;
    heading: string;
    body: string;
    image: string;
    pillars: LawyerApproachPillar[];
    process: Array<{ title: string; body: string }>;
  };
  highlights: {
    eyebrow: string;
    heading: string;
    body: string;
    disclaimer: string;
    items: LawyerHighlight[];
  };
  team: {
    eyebrow: string;
    heading: string;
    body: string;
    partners: LawyerPartner[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    body: string;
    trustMarks: string[];
    items: LawyerTestimonial[];
  };
  consultation: {
    eyebrow: string;
    heading: string;
    body: string;
    note: string;
    bullets: string[];
    details: LawyerContactDetail[];
  };
  footer: {
    tagline: string;
    address: string;
    email: string;
    phone: string;
    links: Array<{ label: string; href: string }>;
  };
};

export const premiumLawyerDemo: LawyerDemoDefinition = {
  kind: "premium-lawyer",
  slug: "premium-lawyer-demo",
  identifier: "lawyer-demo-premium-lawyer",
  demoTitle: "Premium Lawyer Demo",
  demoDescription:
    "Luxury legal website for boutique firms, corporate advisory, and private clients with dark editorial composition, restrained motion, and a discreet inquiry flow.",
  categoryId: "cat-abogado",
  categorySlug: "abogado",
  quoteHref: "/quote?demo=premium-lawyer-demo",
  backHref: "/catalogo/abogado",
  model: {
    id: "model-premium-lawyer",
    name: "Premium Lawyer Demo",
    slug: "premium-lawyer",
    subtitle: "Luxury legal website for boutique firms, corporate advisory, and private clients",
    description:
      "A premium legal demo with a private-advisory tone, elevated typography, curated practice-area storytelling, and a confidential consultation path.",
    visualStyle: "Private advisory editorial",
    thumbnailImage: "/demos/premium-lawyer-demo-cover.svg",
    coverImage: "/demos/premium-lawyer-demo-cover.svg",
    features: ["Corporate", "Private wealth", "Litigation", "Consultation"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Aureline Counsel",
    sector: "Legal / Lawyer",
    styleVariant: "Private advisory editorial",
    tagline: "Strategic Legal Counsel for Businesses, Investors, and Private Clients",
    intro:
      "A premium law firm demo for boutique practices advising companies, investors, and private clients on high-value corporate, tax, wealth, and dispute matters.",
    heroImage:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Request a confidential consultation",
    secondaryCta: "Review practice areas"
  },
  navigation: [
    { label: "Practice Areas", href: "#practice-areas" },
    { label: "Approach", href: "#approach" },
    { label: "Experience", href: "#experience" },
    { label: "Team", href: "#team" },
    { label: "Consultation", href: "#consultation" }
  ],
  palette: {
    bg: "#090b0f",
    bgSoft: "#0f1319",
    bgElevated: "#151a22",
    panel: "rgba(14, 18, 24, 0.84)",
    panelSoft: "rgba(18, 23, 31, 0.68)",
    line: "rgba(219, 198, 167, 0.12)",
    lineStrong: "rgba(219, 198, 167, 0.24)",
    ink: "#f7f1e8",
    muted: "rgba(236, 229, 217, 0.72)",
    accent: "#c6a77e",
    accentStrong: "#e2d0b3",
    accentSoft: "rgba(198, 167, 126, 0.16)",
    accentGlow: "rgba(198, 167, 126, 0.22)",
    ctaInk: "#120f0b"
  },
  hero: {
    eyebrow: "Boutique legal advisory",
    title: "Strategic Legal Counsel for Businesses, Investors, and Private Clients",
    statement: "Discrete, partner-led guidance for decisions where legal precision and judgment both matter.",
    description:
      "Aureline Counsel positions itself as a modern boutique firm for corporate law, tax structuring, real estate, disputes, and private wealth matters. The tone is calm, exact, and intentionally private.",
    badges: ["Corporate law", "Tax & structuring", "Private wealth", "Dispute resolution"],
    stats: [
      { label: "Mandate style", value: "Partner-led" },
      { label: "Response window", value: "Within one business day" },
      { label: "Coverage", value: "Madrid, Barcelona, cross-border" }
    ],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
    spotlight: [
      {
        label: "Corporate advisory",
        title: "Board, shareholder, and transaction support with executive clarity.",
        body: "Built for founders, directors, and investors who need legal structure without unnecessary complexity."
      },
      {
        label: "Private clients",
        title: "Succession, asset protection, and family wealth matters handled with restraint.",
        body: "Private-client work is framed with confidentiality from first contact to implementation."
      },
      {
        label: "Dispute readiness",
        title: "Pre-litigation strategy designed to preserve leverage before conflict escalates.",
        body: "The site presents litigation capability without resorting to aggressive or theatrical language."
      }
    ]
  },
  practiceAreas: {
    eyebrow: "Practice areas",
    heading: "A legal platform designed for high-trust, high-value mandates.",
    body:
      "The service mix combines corporate advisory, private wealth matters, real estate, disputes, and compliance into a calm editorial structure that still feels commercial.",
    items: [
      {
        label: "01",
        title: "Corporate Law",
        body: "Shareholder agreements, governance design, commercial contracts, restructurings, and transaction support for established businesses and founder-led groups.",
        note: "Board support / shareholders / transactions"
      },
      {
        label: "02",
        title: "Tax & Structuring",
        body: "Tax-efficient corporate and asset structures prepared with legal coordination, cross-border awareness, and long-term operational clarity.",
        note: "Holdings / reorganisations / tax planning"
      },
      {
        label: "03",
        title: "Litigation",
        body: "Strategic commercial disputes, claim preparation, risk containment, and negotiation support before matters needlessly harden.",
        note: "Commercial disputes / defence / negotiation"
      },
      {
        label: "04",
        title: "Real Estate",
        body: "Acquisition support, sale transactions, leasing, development contracts, and structuring for property-holding entities and private investors.",
        note: "Transactions / leasing / development"
      },
      {
        label: "05",
        title: "Inheritance & Family Wealth",
        body: "Succession planning, family protocols, estate coordination, and governance frameworks for wealth transfer across generations.",
        note: "Succession / family office / estate planning"
      },
      {
        label: "06",
        title: "Compliance & Regulatory",
        body: "Internal protocols, governance policies, director guidance, and regulatory reviews that reduce exposure without creating operational drag.",
        note: "Policies / governance / internal controls"
      }
    ]
  },
  approach: {
    eyebrow: "Firm approach",
    heading: "Premium legal websites should communicate judgment, not just credentials.",
    body:
      "This demo frames the firm as a long-term adviser rather than a volume-based practice. The layout uses space, contrast, and measured motion to signal control, discretion, and quiet authority.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    pillars: [
      {
        title: "Discretion first",
        body: "Language, hierarchy, and inquiry flow are calibrated for clients who value privacy from the first touchpoint."
      },
      {
        title: "Precision over noise",
        body: "Every section focuses on what sophisticated clients need to understand quickly: scope, quality of counsel, and decision confidence."
      },
      {
        title: "Partner-level visibility",
        body: "The team presentation and consultation flow reinforce direct access rather than a layered institutional feel."
      },
      {
        title: "Relationship-led design",
        body: "The site suggests continuity, not one-off legal services, which suits advisory, tax, property, and wealth mandates."
      }
    ],
    process: [
      {
        title: "Context review",
        body: "A concise intake identifies urgency, conflicts, stakeholders, and the commercial context around the matter."
      },
      {
        title: "Strategic legal design",
        body: "The legal path is shaped around risk, timing, tax impact, negotiation posture, and documentation requirements."
      },
      {
        title: "Execution and stewardship",
        body: "Mandates move with disciplined communication, clear next steps, and continuity from first brief to implementation."
      }
    ]
  },
  highlights: {
    eyebrow: "Representative experience",
    heading: "Curated matters presented with restraint and credibility.",
    body:
      "Instead of inflated claims, the experience section highlights the type of work the firm is built for: structured, high-value, partner-led mandates.",
    disclaimer: "Representative matters shown for positioning only. Outcomes depend on facts, timing, and jurisdiction.",
    items: [
      {
        label: "Corporate",
        title: "Shareholder restructuring for a multi-entity real estate group",
        body: "Advisory around governance resets, partner alignment, and documentation sequencing for a family-owned property structure entering a new investment cycle.",
        outcome: "Governance, timing, and implementation mapped into a phased legal workstream."
      },
      {
        label: "Private wealth",
        title: "Succession and tax planning for a cross-border family holding",
        body: "Coordination of inheritance considerations, tax structuring priorities, and control mechanisms designed to preserve flexibility for future generations.",
        outcome: "A clearer succession roadmap with aligned legal and tax decision points."
      },
      {
        label: "Disputes",
        title: "Pre-litigation containment for a founder-led commercial dispute",
        body: "Early strategic intervention before a contractual disagreement escalated into public conflict, with negotiation posture and evidence preparation handled in parallel.",
        outcome: "Pressure reduced, leverage preserved, and escalation risk better controlled."
      }
    ]
  },
  team: {
    eyebrow: "Lawyers",
    heading: "A partner-level team presented with calm authority.",
    body:
      "The team section avoids generic stock-lawyer cues. Instead, it uses restrained monograms, strong typography, and focused bios that feel more private-client than promotional.",
    partners: [
      {
        initials: "EV",
        name: "Elena Varela",
        role: "Managing Partner · Corporate & Private Advisory",
        body: "Advises shareholders, boards, and private clients on structurings, governance, succession, and strategic legal decisions.",
        specialties: ["Corporate governance", "Private clients", "Real estate structures"]
      },
      {
        initials: "TV",
        name: "Tomás Verne",
        role: "Partner · Tax & Structuring",
        body: "Focuses on tax-efficient legal design for companies, holding vehicles, transactions, and family wealth planning.",
        specialties: ["Tax planning", "Cross-border structures", "Transactional support"]
      },
      {
        initials: "CM",
        name: "Clara Mendez",
        role: "Partner · Litigation & Regulatory",
        body: "Leads dispute strategy, commercial conflict containment, and compliance advisory for growth-stage and established businesses.",
        specialties: ["Commercial disputes", "Compliance", "Risk containment"]
      }
    ]
  },
  testimonials: {
    eyebrow: "Client trust",
    heading: "Understated proof for executives, investors, and private clients.",
    body:
      "The testimonial treatment remains credible and discreet, matching the tone expected of a premium legal advisory website rather than a startup sales page.",
    trustMarks: [
      "Partner-led mandates",
      "Private-client discretion",
      "Board and shareholder support",
      "Cross-border coordination",
      "Real estate transactions",
      "Regulatory readiness"
    ],
    items: [
      {
        quote: "We valued the judgment and restraint as much as the technical work. Every step felt deliberate and properly prepared.",
        author: "Chief Financial Officer",
        role: "Family-owned real estate group"
      },
      {
        quote: "The firm brought clarity to a difficult shareholder situation without turning the process into unnecessary conflict.",
        author: "Chief Executive Officer",
        role: "Founder-led industrial company"
      },
      {
        quote: "Communication was concise, confidential, and consistently partner-level from the first exchange onward.",
        author: "Private Client Adviser",
        role: "Wealth and succession matter"
      }
    ]
  },
  consultation: {
    eyebrow: "Consultation",
    heading: "Request a confidential consultation.",
    body:
      "The closing section invites a discreet first exchange with enough structure to feel serious, but without burdening the user with a heavy legal intake form.",
    note: "This demo can be adapted with CRM routing, conflict-check steps, secure upload, and a more detailed matter questionnaire.",
    bullets: [
      "Confidential handling from first contact",
      "Initial conflict review before substantive discussion",
      "Partner response within one business day",
      "Clear next-step memo after the first call"
    ],
    details: [
      {
        label: "Email",
        value: "confidential@aurelinecounsel.com",
        href: "mailto:confidential@aurelinecounsel.com"
      },
      {
        label: "Phone",
        value: "+34 91 000 00 00",
        href: "tel:+34910000000"
      },
      {
        label: "Coverage",
        value: "Madrid / Barcelona / cross-border advisory"
      }
    ]
  },
  footer: {
    tagline: "Boutique legal counsel for corporate decisions, private wealth, and complex disputes.",
    address: "Paseo de la Castellana 00, Madrid · Meeting by appointment",
    email: "confidential@aurelinecounsel.com",
    phone: "+34 91 000 00 00",
    links: [
      { label: "Practice Areas", href: "#practice-areas" },
      { label: "Approach", href: "#approach" },
      { label: "Experience", href: "#experience" },
      { label: "Consultation", href: "#consultation" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Legal Notice", href: "/legal/legal-notice" }
    ]
  }
};
