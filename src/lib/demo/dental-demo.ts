import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type DentalDemoPalette = {
  bg: string;
  bgSoft: string;
  panel: string;
  panelSoft: string;
  line: string;
  ink: string;
  muted: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  highlight: string;
  glow: string;
  ctaInk: string;
};

type AssuranceCard = {
  label: string;
  title: string;
  body: string;
};

type ServiceItem = {
  eyebrow: string;
  title: string;
  body: string;
  detail: string;
};

type TreatmentItem = {
  title: string;
  body: string;
  duration: string;
  note: string;
};

type TeamMember = {
  name: string;
  role: string;
  focus: string;
  bio: string;
  initials: string;
};

type TestimonialItem = {
  label: string;
  quote: string;
  context: string;
};

type JourneyStep = {
  label: string;
  title: string;
  body: string;
  note: string;
};

export type DentalClinicDemoDefinition = {
  kind: "dental-clinic-premium";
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
  palette: DentalDemoPalette;
  demoMeta: {
    title: string;
    description: string;
    adaptableTo: string[];
    modules: string[];
  };
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    primaryImage: string;
    secondaryImage: string;
    tertiaryImage: string;
    assuranceCards: AssuranceCard[];
  };
  signature: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    feature: {
      eyebrow: string;
      title: string;
      body: string;
      image: string;
      tags: string[];
      note: string;
    };
  };
  services: {
    heading: string;
    body: string;
    items: ServiceItem[];
  };
  treatments: {
    heading: string;
    body: string;
    lead: {
      title: string;
      body: string;
      image: string;
      bullets: string[];
    };
    items: TreatmentItem[];
  };
  team: {
    heading: string;
    body: string;
    director: {
      name: string;
      role: string;
      bio: string;
      image: string;
      credentials: string[];
    };
    members: TeamMember[];
  };
  testimonials: {
    heading: string;
    body: string;
    disclaimer: string;
    items: TestimonialItem[];
  };
  journey: {
    heading: string;
    body: string;
    steps: JourneyStep[];
  };
  appointment: {
    heading: string;
    body: string;
    benefits: string[];
    slots: Array<{ label: string; value: string }>;
    note: string;
    chips: string[];
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

export const dentalClinicDemo: DentalClinicDemoDefinition = {
  kind: "dental-clinic-premium",
  slug: "aurea-dental-demo",
  identifier: "dental-demo-aurea-2026",
  demoTitle: "Premium Dental Clinic Demo",
  demoDescription:
    "Landing premium para clinica dental privada con direccion editorial, ritmo suave, tarjetas de tratamientos, equipo y un cierre fuerte hacia consulta.",
  categoryId: "cat-dentista",
  categorySlug: "dentista",
  quoteHref: "/quote?demo=aurea-dental-demo",
  backHref: "/catalogo",
  model: {
    id: "model-aurea-dental",
    name: "Aurea Dental",
    slug: "aurea-dental",
    subtitle: "Landing premium para clinica dental privada con direccion serena, tratamientos claros y cita consultiva.",
    description:
      "Pensado para clinicas dentales que quieren parecer mas exclusivas, humanas y precisas sin caer en un look medico generico.",
    visualStyle: "Luxury healthcare editorial",
    thumbnailImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
    features: ["Smile design", "Implantes", "Equipo medico", "Consulta privada"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Aurea Dental Atelier",
    sector: "Dentista",
    styleVariant: "Luxury healthcare editorial",
    tagline: "Precision dentistry shaped around calm consultations, elegant treatment planning, and visible trust.",
    intro:
      "Una demo de clinica dental premium que cambia el lenguaje SaaS del referente por una experiencia de salud privada, sobria y muy comercial.",
    heroImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Solicitar una consulta privada",
    secondaryCta: "Ver tratamientos"
  },
  navigation: [
    { label: "Clinic", href: "#clinic" },
    { label: "Services", href: "#services" },
    { label: "Treatments", href: "#treatments" },
    { label: "Team", href: "#team" },
    { label: "Consultation", href: "#appointments" }
  ],
  palette: {
    bg: "#f2eee8",
    bgSoft: "#e5edef",
    panel: "rgba(255,255,255,0.78)",
    panelSoft: "rgba(255,255,255,0.58)",
    line: "rgba(23, 47, 56, 0.12)",
    ink: "#10202b",
    muted: "rgba(16, 32, 43, 0.68)",
    accent: "#7db9b5",
    accentStrong: "#1d4753",
    accentSoft: "rgba(125, 185, 181, 0.16)",
    highlight: "#c6a17f",
    glow: "rgba(125, 185, 181, 0.2)",
    ctaInk: "#f8f4ee"
  },
  demoMeta: {
    title: "A private-clinic concept built for trust, clarity, and premium treatment positioning.",
    description:
      "The page treats dentistry as a considered service: quiet arrival, guided diagnosis, signature treatments, visible specialists, and a softer path into consultation.",
    adaptableTo: ["Private clinics", "Smile design studios", "Implant centers", "Luxury family dentistry", "Orthodontic practices"],
    modules: ["Editorial hero", "Service cards", "Treatment architecture", "Team storytelling", "Consultation CTA"]
  },
  hero: {
    eyebrow: "Private dentistry, calmer by design",
    title: "A modern dental clinic concept with the polish of a luxury brand and the clarity of elite healthcare.",
    statement: "Editorial composition, premium spacing, and a consultation-first flow built for higher-trust appointments.",
    description:
      "Aurea Dental Atelier is structured as a commercial landing concept for clinics that sell confidence, precision, and patient care from the first screen instead of relying on sterile generic templates.",
    badges: ["Smile design", "Implant planning", "Preventive care", "Private consultations"],
    stats: [
      { label: "First-visit rhythm", value: "60 min" },
      { label: "Private treatment suites", value: "04" },
      { label: "Treatment pillars", value: "06" }
    ],
    primaryImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1400&q=80",
    tertiaryImage:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80",
    assuranceCards: [
      {
        label: "Private consultations",
        title: "Diagnosis, imaging, and treatment roadmap in one calm session.",
        body: "The opening CTA is framed around a premium consultation rather than a hard-sell appointment."
      },
      {
        label: "Aesthetic precision",
        title: "Smile design uses mockups and digital references before treatment begins.",
        body: "Patients understand shape, tone, and bite decisions before committing to cosmetic work."
      },
      {
        label: "Digital planning",
        title: "Scans, photography, and guided clinical decisions without visual clutter.",
        body: "The interface communicates modern workflow without falling into tech-product language."
      }
    ]
  },
  signature: {
    eyebrow: "Clinic atmosphere",
    title: "The visual system feels private, composed, and reassuring before it ever starts selling treatment.",
    body:
      "Instead of shouting credentials, the layout uses spacing, editorial scale, and calm sequencing to make the clinic feel more premium and more trustworthy.",
    points: [
      "Quiet arrival and reception language",
      "Service architecture that reduces confusion",
      "Specialists introduced with authority and warmth",
      "Consultation CTA repeated without pressure"
    ],
    feature: {
      eyebrow: "Signature environment",
      title: "A clinic page that feels designed, not assembled.",
      body:
        "Image, typography, and panel choreography work together so the landing page reads like a luxury healthcare brand while still converting toward appointment intent.",
      image:
        "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1600&q=80",
      tags: ["Quiet reception", "Guided arrival", "Soft contrast", "Editorial healthcare"],
      note: "This concept is intentionally polished enough to sit inside the catalog as a showcase piece for premium dental clients."
    }
  },
  services: {
    heading: "Core services positioned as treatment pillars, not a generic list.",
    body:
      "Each service card frames what the clinic actually offers and why the patient should care, while keeping the tone premium and direct.",
    items: [
      {
        eyebrow: "Preventive care",
        title: "Comprehensive exams and maintenance with a calm, premium first impression.",
        body:
          "Preventive care is positioned as part of long-term oral aesthetics and confidence, not just routine hygiene.",
        detail: "Ideal for clinics that want to present recurring care without looking transactional."
      },
      {
        eyebrow: "Aesthetic dentistry",
        title: "Smile design, whitening, and veneer planning with visible treatment intent.",
        body:
          "The card language makes cosmetic work feel refined and considered, with room for mockups, photography, and decision guidance.",
        detail: "Fits clinics where perceived taste and case presentation are central to conversion."
      },
      {
        eyebrow: "Restorative and implants",
        title: "Implant planning and ceramic restorations explained with more clarity and less friction.",
        body:
          "High-value treatments are framed around trust, sequencing, and specialist confidence rather than aggressive claims.",
        detail: "Built for implant-focused practices that need authority without cold institutional tone."
      }
    ]
  },
  treatments: {
    heading: "Signature treatments can expand into richer sections without losing composure.",
    body:
      "The treatment area mixes one editorial lead block with a sharper card grid, so the page can feel premium while still communicating options clearly.",
    lead: {
      title: "Signature smile design",
      body:
        "A flagship treatment section that combines visual refinement, functional review, and a gentler narrative around cosmetic dentistry.",
      image:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
      bullets: [
        "Digital mockups before treatment decisions",
        "Face, smile, and bite reviewed together",
        "Material and finish explained without jargon",
        "Consultation flow that feels bespoke"
      ]
    },
    items: [
      {
        title: "Ceramic veneers",
        body: "Presented as a tailored aesthetic plan with texture, contour, and proportion explained upfront.",
        duration: "2-3 visits",
        note: "High-perception treatment card"
      },
      {
        title: "Clear aligners",
        body: "Structured around discretion, comfort, and visual planning rather than a generic orthodontic list.",
        duration: "Phased plan",
        note: "Ideal for premium adult cases"
      },
      {
        title: "Implant rehabilitation",
        body: "Shown with more authority and reassurance, balancing function, longevity, and guided recovery.",
        duration: "Guided timeline",
        note: "Specialist-led conversion block"
      },
      {
        title: "Bite and restorative care",
        body: "For clinics that need to position functional dentistry with the same level of polish as cosmetic work.",
        duration: "Custom review",
        note: "Clinical clarity without clutter"
      }
    ]
  },
  team: {
    heading: "The team section presents leadership and specialists with more authorship.",
    body:
      "Instead of anonymous doctor cards, the composition gives one clinical lead real presence and uses supporting specialist cards to build confidence across treatments.",
    director: {
      name: "Dr. Elena Serra",
      role: "Clinical director and smile design lead",
      bio:
        "The lead profile anchors the clinic with aesthetic judgement, clinical precision, and a quieter tone that feels personal rather than corporate.",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80",
      credentials: ["DDS", "Aesthetic planning", "Rehabilitative cases", "Digital workflow"]
    },
    members: [
      {
        name: "Dr. Mateo Ibarra",
        role: "Implantology",
        focus: "Guided implant planning",
        bio: "Focused on restorative stability, surgical clarity, and treatment sequencing for higher-value cases.",
        initials: "MI"
      },
      {
        name: "Dr. Sofia Vidal",
        role: "Orthodontics",
        focus: "Aligners and bite design",
        bio: "Introduces discreet orthodontic treatment with cleaner decision support and calmer patient education.",
        initials: "SV"
      },
      {
        name: "Paula Nunez",
        role: "Patient experience",
        focus: "Consultation and follow-up",
        bio: "Keeps the front-end of the experience personal, well-paced, and coherent with the premium brand language.",
        initials: "PN"
      }
    ]
  },
  testimonials: {
    heading: "Patient-story cards are styled as concept reviews, not fake social proof.",
    body:
      "The section still demonstrates how premium feedback could be presented, but it does so honestly inside the catalog demo.",
    disclaimer: "Composite sample copy used only to demonstrate testimonial treatment inside this concept showcase.",
    items: [
      {
        label: "Concept review / smile design",
        quote:
          "The whole experience felt quieter and more considered than what patients usually expect from a dental website. The consultation promise felt genuinely premium.",
        context: "Shows how cosmetic-treatment feedback can reinforce elegance and trust."
      },
      {
        label: "Concept review / implant planning",
        quote:
          "High-value treatments are explained with clarity and without hard-selling, which makes the clinic feel more expert and more reassuring.",
        context: "Useful for clinics positioning implant or restorative work with authority."
      },
      {
        label: "Concept review / family dentistry",
        quote:
          "The visual language is warm enough to feel human and polished enough to justify a higher-end patient experience.",
        context: "Demonstrates a softer testimonial layout for broader private-practice positioning."
      }
    ]
  },
  journey: {
    heading: "The consultation journey is paced like a premium service, not a generic booking widget.",
    body:
      "This closing sequence is designed to lower hesitation: clarify what happens first, what the patient receives, and how the clinic follows up.",
    steps: [
      {
        label: "Step 01",
        title: "Private consultation request",
        body: "The CTA frames the first contact as a guided consultation, not just an appointment slot.",
        note: "Better fit for premium lead capture"
      },
      {
        label: "Step 02",
        title: "Clinical review and digital records",
        body: "Photography, scans, and context gathering give the visit tangible value before treatment is discussed.",
        note: "Supports higher-trust treatment planning"
      },
      {
        label: "Step 03",
        title: "Treatment roadmap with next steps",
        body: "Patients leave with a clearer view of options, sequencing, and expected outcomes.",
        note: "Strong handoff into consultation sales"
      }
    ]
  },
  appointment: {
    heading: "Invite the patient into a private consultation with confidence.",
    body:
      "The final CTA panel is built to close the concept with clarity, elegance, and enough operational detail to feel ready for a real clinic deployment.",
    benefits: [
      "60-minute first consultation frame",
      "Photography and scan-ready positioning",
      "Treatment priorities reviewed in person",
      "Follow-up summary prepared after the visit"
    ],
    slots: [
      { label: "Consultation format", value: "Private diagnostic visit" },
      { label: "Typical reply", value: "Within one business day" },
      { label: "Best for", value: "Aesthetic, implant, and complex restorative cases" },
      { label: "Session output", value: "Clear next-step roadmap" }
    ],
    note: "Built as a commercial showcase panel for the catalog, with strong CTA hierarchy and a calmer luxury-healthcare tone.",
    chips: ["Appointment CTA", "High-end clinic", "Premium trust", "Luxury healthcare"]
  },
  footer: {
    tagline: "A premium dental clinic concept shaped for trust, composure, and stronger consultation positioning inside the Velnori catalog.",
    links: [
      { label: "Clinic", href: "#clinic" },
      { label: "Treatments", href: "#treatments" },
      { label: "Team", href: "#team" },
      { label: "Consultation", href: "#appointments" },
      { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "aurea-dental-demo" }) }
    ]
  }
};
