export type PremiumCaptureLandingDemoDefinition = {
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
    stats: Array<{ value: string; label: string }>;
    offerCard: {
      eyebrow: string;
      title: string;
      body: string;
      bullets: string[];
      note: string;
    };
  };
  valueProps: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string }>;
  };
  offer: {
    eyebrow: string;
    heading: string;
    body: string;
    blocks: Array<{ title: string; body: string; bullets: string[]; note: string }>;
  };
  proof: {
    eyebrow: string;
    heading: string;
    body: string;
    metrics: Array<{ value: string; label: string; detail: string }>;
    testimonials: Array<{ quote: string; author: string; role: string }>;
    trustMarks: string[];
  };
  process: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: Array<{ step: string; title: string; body: string }>;
  };
  faqs: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ question: string; answer: string }>;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
  };
};

export const premiumCaptureLandingDemo: PremiumCaptureLandingDemoDefinition = {
  slug: "landing-page-captacion",
  serviceSlug: "landing-page-captacion",
  demoTitle: "Premium Lead Capture Landing Demo",
  demoDescription:
    "Conversion-focused landing page demo for premium offers, workshops, launches, and lead generation campaigns with stronger CTA rhythm, proof, and momentum.",
  quoteHref: "/quote?demo=landing-page-captacion",
  backHref: "/catalogo",
  pageMeta: {
    businessName: "Signal Launch Sprint",
    sector: "Premium offer launch intensive",
    styleVariant: "Modern high-conversion launch page",
    tagline: "A conversion-focused landing demo for premium services, launches, and workshops that need calls, leads, or reservations fast.",
    intro:
      "Signal Launch Sprint is framed as a premium offer for expert-led firms preparing a launch, campaign, or high-value conversion push. The landing is built to compress message, amplify proof, and drive a clear next action without clutter.",
    heroImage:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1800&q=80",
    primaryCta: "Solicitar una llamada estrategica",
    secondaryCta: "Ver el sprint"
  },
  navigation: [
    { label: "Value", href: "#value" },
    { label: "Offer", href: "#offer" },
    { label: "Proof", href: "#proof" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" }
  ],
  hero: {
    eyebrow: "Launch-ready conversion page",
    title: "A landing built to turn attention into calls, qualified leads, and booked momentum.",
    statement: "Sharper, faster, and more conversion-forward than the corporate demo, but still premium enough for high-ticket offers.",
    description:
      "The structure follows a tighter landing rhythm: headline, promise, proof, offer blocks, process, objection handling, and repeated CTA visibility across breakpoints.",
    badges: ["2-week launch sprint", "Single-offer page logic", "CTA visibility across all breakpoints", "Premium tone without filler"],
    stats: [
      { value: "14", label: "Days from brief to launch-ready page" },
      { value: "3", label: "CTA placements before the final block" },
      { value: "1", label: "Primary action the page is built to win" }
    ],
    offerCard: {
      eyebrow: "Current launch window",
      title: "Private sprint for premium offers that need fast clarity and cleaner conversion logic.",
      body:
        "Ideal for launches, workshops, expert services, or reservation-led campaigns where the message must land quickly and the call to action cannot get diluted.",
      bullets: ["High-conversion headline system", "Offer stack with benefit-first structure", "Proof, FAQ, and final CTA sequence"],
      note: "The page is designed to drive one next action clearly: a call, an application, or a reservation."
    }
  },
  valueProps: {
    eyebrow: "Core value proposition",
    heading: "The landing sells one offer, one promise, and one next step with more momentum.",
    body:
      "This section front-loads clarity. The visitor understands what the offer is, why it matters, and what happens next without needing to interpret an agency-style wall of sections.",
    items: [
      {
        title: "Message compression",
        body: "The copy is cut for fast understanding, so the visitor reaches the point of intent before attention drops."
      },
      {
        title: "Premium clarity",
        body: "Visual polish, spacing, and hierarchy make the page feel current and premium without looking like generic performance-marketing filler."
      },
      {
        title: "Conversion momentum",
        body: "Every section moves toward the CTA. No detours, no navigation sprawl, and no decorative blocks that weaken the action."
      }
    ]
  },
  offer: {
    eyebrow: "Offer blocks",
    heading: "The offer is broken into persuasive blocks that make the action feel obvious.",
    body:
      "Instead of a vague service description, the page frames an offer the visitor can understand quickly: what is included, why it matters, and how it leads to the promised result.",
    blocks: [
      {
        title: "Diagnostic session",
        body: "A short strategic review that tightens the promise, isolates the angle, and identifies what the landing must say in the first seconds.",
        bullets: ["Promise and audience recut", "Friction and objection map", "CTA logic before layout"],
        note: "Used to remove ambiguity before design begins."
      },
      {
        title: "Conversion page build",
        body: "The landing itself is structured around one offer, visible proof, benefit-led sections, and a stronger sense of pace from top to bottom.",
        bullets: ["Hero and value stack", "Offer blocks and trust", "Responsive CTA treatment"],
        note: "Built for speed of understanding and cleaner conversion."
      },
      {
        title: "Launch-ready assets",
        body: "The page closes with final CTA logic, FAQ handling, and the essential blocks needed to support paid traffic, outbound, or warm launch lists.",
        bullets: ["FAQ for objections", "Closing CTA sequence", "Current and premium visual tone"],
        note: "Prepared to go live without feeling rushed or generic."
      }
    ]
  },
  proof: {
    eyebrow: "Social proof and trust",
    heading: "Proof appears early enough to support action, not buried at the bottom as decoration.",
    body:
      "The benchmark direction leans into visible evidence and metrics early. This demo adapts that into a cleaner premium version with numbers, trust marks, and short testimonial blocks.",
    metrics: [
      {
        value: "28",
        label: "Launches supported across expert-led offers",
        detail: "Used here as proof that the page is attached to a repeatable conversion process."
      },
      {
        value: "74%",
        label: "Warm-traffic call booking rate on best-fit launches",
        detail: "A metric block that reinforces conversion intent without turning the page into an ad cliché."
      },
      {
        value: "3x",
        label: "Stronger qualified response versus generic service pages",
        detail: "Signals the difference between a focused landing and a broad website page."
      }
    ],
    testimonials: [
      {
        quote:
          "The page made the offer feel immediate. People stopped asking what it was and started asking how soon they could book.",
        author: "Lucia Romero",
        role: "Founder, executive workshop program"
      },
      {
        quote:
          "It had momentum from the first screen. Cleaner message, stronger proof, and a CTA path that felt much easier to say yes to.",
        author: "Mateo Vidal",
        role: "Growth lead, premium advisory launch"
      }
    ],
    trustMarks: [
      "Built for launches, intensives, and campaign-led offers",
      "Suitable for calls, applications, or reservations",
      "CTA-first layout tuned for mobile and desktop",
      "Premium design layer without losing conversion discipline"
    ]
  },
  process: {
    eyebrow: "How it works",
    heading: "The process is short, clear, and designed to get the page live while the offer still has energy.",
    body:
      "This section shows momentum. Each step feels fast enough for a real launch timeline while still sounding premium and intentional.",
    steps: [
      {
        step: "01",
        title: "Offer and audience cut",
        body: "We isolate the audience, clarify the offer, and tighten the headline promise before the page starts taking shape."
      },
      {
        step: "02",
        title: "Conversion sequence",
        body: "Hero, proof, benefits, offer blocks, and CTA rhythm are ordered so the page keeps pushing toward the same next action."
      },
      {
        step: "03",
        title: "Visual polish and responsive pass",
        body: "The layout is sharpened for premium perception and then resolved carefully for mobile-first reading and CTA visibility."
      },
      {
        step: "04",
        title: "Launch and iteration",
        body: "The page goes live with enough clarity and structure to support a campaign, launch window, or reservation push immediately."
      }
    ]
  },
  faqs: {
    eyebrow: "FAQ",
    heading: "The FAQ handles the objections that usually block a booking or application.",
    body:
      "Instead of generic filler, the FAQ answers the real questions a launch page needs to resolve before the visitor acts.",
    items: [
      {
        question: "Is this only for workshops or can it work for premium services too?",
        answer:
          "It works for premium services, launches, workshops, intensives, and reservation-led offers. The important part is that the page is built around one action and one message hierarchy."
      },
      {
        question: "Can the CTA be a call, an application, or a reservation?",
        answer:
          "Yes. The structure supports whichever action matters most, as long as the page is not trying to split attention between several competing goals."
      },
      {
        question: "What makes this different from a normal service page?",
        answer:
          "A service page explains a business. A landing page compresses a single offer and builds momentum toward one conversion event with far less distraction."
      },
      {
        question: "Can this be used with ads or a launch list?",
        answer:
          "Yes. The layout and CTA logic are designed to support traffic from ads, email sequences, outbound campaigns, or a launch audience already warmed to the offer."
      }
    ]
  },
  finalCta: {
    eyebrow: "Final CTA",
    heading: "If the offer is live or about to launch, the next step should be visible and easy to take now.",
    body:
      "The closing block keeps the tone premium while making the call to action unmissable. This is where the landing turns momentum into an actual booking, application, or reservation.",
    bullets: [
      "Private strategy call or scoped review",
      "Clear recommendation on angle, structure, and CTA",
      "Fast timeline for launch-ready delivery"
    ]
  }
};
