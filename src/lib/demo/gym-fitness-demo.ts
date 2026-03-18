import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type GymDemoPalette = {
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
  accentContrast: string;
  steel: string;
  ember: string;
  glow: string;
  ctaInk: string;
};

type HeroNote = {
  label: string;
  title: string;
  body: string;
};

type MetricItem = {
  label: string;
  value: string;
  detail: string;
};

type ProgramIconKey = "dumbbell" | "zap" | "scale" | "shield" | "heart" | "salad";

type ProgramItem = {
  icon: ProgramIconKey;
  name: string;
  detail: string;
  meta: string;
};

type RhythmStep = {
  label: string;
  title: string;
  body: string;
  metric: string;
};

type ScheduleSlot = {
  time: string;
  className: string;
  coach: string;
  focus: string;
};

type ScheduleDay = {
  label: string;
  focus: string;
  energy: string;
  slots: ReadonlyArray<ScheduleSlot>;
};

type CoachProfile = {
  name: string;
  role: string;
  image: string;
  specialty: string;
  bio: string;
  metrics: ReadonlyArray<string>;
};

type MembershipPlan = {
  name: string;
  price: string;
  cadence: string;
  badge: string;
  description: string;
  perks: ReadonlyArray<string>;
  note: string;
};

type TransformationStory = {
  name: string;
  duration: string;
  image: string;
  before: string;
  after: string;
  result: string;
  quote: string;
  stat: string;
};

type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
  highlight: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

export type GymFitnessDemoDefinition = {
  kind: "gym-fitness";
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
    features: ReadonlyArray<string>;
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
  navigation: ReadonlyArray<{ label: string; href: string }>;
  palette: GymDemoPalette;
  demoMeta: {
    title: string;
    description: string;
    adaptableTo: ReadonlyArray<string>;
    modules: ReadonlyArray<string>;
  };
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: ReadonlyArray<string>;
    stats: ReadonlyArray<{ label: string; value: string }>;
    primaryImage: string;
    secondaryImage: string;
    tertiaryImage: string;
    notes: ReadonlyArray<HeroNote>;
  };
  metrics: ReadonlyArray<MetricItem>;
  programs: {
    heading: string;
    body: string;
    items: ReadonlyArray<ProgramItem>;
  };
  rhythm: {
    heading: string;
    body: string;
    steps: ReadonlyArray<RhythmStep>;
  };
  schedule: {
    heading: string;
    body: string;
    days: ReadonlyArray<ScheduleDay>;
    concierge: {
      title: string;
      body: string;
      messages: ReadonlyArray<{ from: "member" | "coach"; text: string }>;
      bullets: ReadonlyArray<string>;
    };
  };
  coaches: {
    heading: string;
    body: string;
    items: ReadonlyArray<CoachProfile>;
  };
  memberships: {
    heading: string;
    body: string;
    items: ReadonlyArray<MembershipPlan>;
  };
  transformations: {
    eyebrow: string;
    title: string;
    body: string;
    items: ReadonlyArray<TransformationStory>;
  };
  testimonials: {
    heading: string;
    body: string;
    items: ReadonlyArray<TestimonialItem>;
  };
  faq: {
    heading: string;
    body: string;
    items: ReadonlyArray<FaqItem>;
  };
  finalCta: {
    heading: string;
    body: string;
    chips: ReadonlyArray<string>;
    note: string;
  };
  footer: {
    tagline: string;
    links: ReadonlyArray<{ label: string; href: string }>;
  };
};

export const forgeFitnessClubDemo: GymFitnessDemoDefinition = {
  kind: "gym-fitness",
  slug: "forge-fitness-club-demo",
  identifier: "gym-fitness-demo-forge-fitness-club",
  demoTitle: "Gym / Fitness Demo",
  demoDescription:
    "Premium fitness club demo with a cinematic hero, performance-led programs, schedule preview, coaches, pricing, transformation stories, and elegant motion for the catalog.",
  categoryId: "cat-gimnasio",
  categorySlug: "gimnasio",
  quoteHref: "/quote?demo=forge-fitness-club-demo",
  backHref: "/catalogo",
  model: {
    id: "model-forge-fitness-club",
    name: "Forge Fitness Club",
    slug: "forge-fitness-club",
    subtitle: "Premium gym demo for coaching, classes, recovery, nutrition, and transformation.",
    description:
      "Built for high-performance gyms and boutique fitness clubs that sell discipline, community, and visible results without looking generic.",
    visualStyle: "Cinematic performance club",
    thumbnailImage:
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1600&q=80",
    features: ["Fitness", "Gym", "Premium", "Coaching", "Wellness", "Performance"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "Forge Fitness Club",
    sector: "Gym / Fitness",
    styleVariant: "Cinematic performance",
    tagline: "Train with intent. Build strength, increase energy, and transform your routine.",
    intro:
      "A premium landing page for gyms that want to feel athletic, cinematic, and commercially sharp from the first frame to the final call to action.",
    heroImage:
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Reservar una visita",
    secondaryCta: "Ver horarios"
  },
  navigation: [
    { label: "Programs", href: "#programs" },
    { label: "Schedule", href: "#schedule" },
    { label: "Coaches", href: "#coaches" },
    { label: "Membership", href: "#membership" },
    { label: "Results", href: "#results" },
    { label: "FAQ", href: "#faq" }
  ],
  palette: {
    bg: "#05070b",
    bgSoft: "#0b1016",
    panel: "rgba(11, 16, 23, 0.86)",
    panelSoft: "rgba(16, 23, 34, 0.66)",
    line: "rgba(219, 236, 228, 0.13)",
    ink: "#f4f7f4",
    muted: "rgba(227, 234, 230, 0.72)",
    accent: "#d8ff54",
    accentStrong: "#51e5b6",
    accentSoft: "rgba(216, 255, 84, 0.16)",
    accentContrast: "#081108",
    steel: "#95a8b6",
    ember: "#ff8b64",
    glow: "rgba(216, 255, 84, 0.28)",
    ctaInk: "#091008"
  },
  demoMeta: {
    title: "A fitness website that sells performance, not just access.",
    description:
      "Forge is structured for coaching-led gyms, ambitious members, and a stronger membership story: training, recovery, nutrition, and proof.",
    adaptableTo: ["Boutique gym", "Strength club", "Transformation studio", "Personal training hub", "Hybrid wellness brand"],
    modules: ["Hero cinematic", "Metrics strip", "Programs", "Schedule", "Coach profiles", "Membership plans", "Success stories", "FAQ"]
  },
  hero: {
    eyebrow: "Performance community",
    title: "Train with intent. Build a stronger life.",
    statement: "Elite coaching, smart recovery, real results.",
    description:
      "Forge Fitness Club is designed for people who want more than machines and mirrors. The system pairs strength, conditioning, recovery, and nutrition so members can stay consistent and see measurable change.",
    badges: ["Strength", "Conditioning", "Recovery", "Nutrition"],
    stats: [
      { label: "Active members", value: "2.8k" },
      { label: "Coaches", value: "18" },
      { label: "Classes per week", value: "96" }
    ],
    primaryImage:
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1600&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=80",
    tertiaryImage:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
    notes: [
      {
        label: "06:00 rhythm",
        title: "First session. Zero dead air.",
        body: "Coached strength blocks start early, playlists hit hard, and every lane is programmed with intent."
      },
      {
        label: "Community",
        title: "More than a gym. A performance crew.",
        body: "Members train together, track progress together, and stay accountable through weekly coaching touchpoints."
      },
      {
        label: "Recovery",
        title: "Output improves when reset is built in.",
        body: "Mobility work, contrast recovery, and nutrition reviews keep the routine sustainable and premium."
      }
    ]
  },
  metrics: [
    { label: "Members", value: "2,840", detail: "Committed across training, classes, and PT." },
    { label: "Master trainers", value: "18", detail: "Strength, conditioning, mobility, and nutrition." },
    { label: "Classes / week", value: "96", detail: "From 05:45 starts to late recovery sessions." },
    { label: "Satisfaction", value: "98%", detail: "Retention driven by coaching quality and atmosphere." },
    { label: "Transformations", value: "1,140+", detail: "Member journeys tracked with real check-ins." }
  ],
  programs: {
    heading: "Programs built around repeatable progress.",
    body:
      "Every offer is tied to a clear training outcome, a coaching method, and a rhythm members can actually maintain.",
    items: [
      {
        icon: "dumbbell",
        name: "Strength Training",
        detail: "Progressive lifting cycles, movement coaching, and measurable strength benchmarks.",
        meta: "Barbell blocks · coached lanes"
      },
      {
        icon: "zap",
        name: "Functional Fitness",
        detail: "Engine work, sleds, carries, intervals, and athletic movement patterns for full-body capacity.",
        meta: "Hybrid sessions · athletic circuits"
      },
      {
        icon: "scale",
        name: "Weight Loss",
        detail: "Structured training, weekly accountability, and habit systems built for sustainable change.",
        meta: "Body recomposition · check-ins"
      },
      {
        icon: "shield",
        name: "Personal Training",
        detail: "1:1 coaching for technique, confidence, and faster adaptation to an ambitious goal.",
        meta: "Private coaching · data-led"
      },
      {
        icon: "heart",
        name: "Mobility & Recovery",
        detail: "Breath-led resets, mobility circuits, and recovery protocols that support consistency.",
        meta: "Recovery lab · reset room"
      },
      {
        icon: "salad",
        name: "Nutrition Coaching",
        detail: "Simple nutrition systems, protein targets, and behavior feedback that fits real schedules.",
        meta: "Meal strategy · habit support"
      }
    ]
  },
  rhythm: {
    heading: "A timeline that feels like a real training week.",
    body:
      "The page keeps a clear cadence: assess, train, recover, and stack momentum. That rhythm mirrors the way members progress inside the club.",
    steps: [
      {
        label: "Week 01",
        title: "Movement screen and baseline metrics",
        body: "Every member starts with a coach-led intake, benchmark lifts, and a practical routine audit.",
        metric: "45 min onboarding"
      },
      {
        label: "Week 02-04",
        title: "Technique and consistency lock in",
        body: "Strength patterns are cleaned up, schedules are stabilized, and energy starts to move upward.",
        metric: "3 coached sessions / week"
      },
      {
        label: "Week 05-08",
        title: "Conditioning and recovery scale together",
        body: "Training density increases while mobility, sleep, and nutrition habits keep output sustainable.",
        metric: "1 recovery block added"
      },
      {
        label: "Week 09+",
        title: "Transformation becomes visible",
        body: "Body composition, confidence, and performance markers all start to reflect the routine.",
        metric: "Results review every 28 days"
      }
    ]
  },
  schedule: {
    heading: "A class schedule with real energy behind it.",
    body:
      "Morning lifters, lunch-break express sessions, evening club energy, and dedicated recovery windows. The structure sells lifestyle as much as it sells training.",
    days: [
      {
        label: "Monday",
        focus: "Upper strength",
        energy: "Heavy start",
        slots: [
          { time: "05:45", className: "Lift Lab", coach: "Maya", focus: "Strength" },
          { time: "12:30", className: "Express Engine", coach: "Noah", focus: "Conditioning" },
          { time: "19:00", className: "Club Conditioning", coach: "Zara", focus: "Hybrid" }
        ]
      },
      {
        label: "Wednesday",
        focus: "Lower strength",
        energy: "Technical build",
        slots: [
          { time: "06:15", className: "Forge Lower", coach: "Elio", focus: "Strength" },
          { time: "18:00", className: "Sweat Circuit", coach: "Maya", focus: "Fat loss" },
          { time: "20:00", className: "Mobility Reset", coach: "Lina", focus: "Recovery" }
        ]
      },
      {
        label: "Friday",
        focus: "Power + pace",
        energy: "High intent",
        slots: [
          { time: "07:00", className: "Power Sprint", coach: "Noah", focus: "Athletic" },
          { time: "13:00", className: "Core Express", coach: "Lina", focus: "Core" },
          { time: "18:30", className: "Friday Team WOD", coach: "Zara", focus: "Community" }
        ]
      },
      {
        label: "Saturday",
        focus: "Community and recovery",
        energy: "Club day",
        slots: [
          { time: "09:00", className: "Strong Start", coach: "Elio", focus: "Full body" },
          { time: "11:00", className: "Partner Burn", coach: "Zara", focus: "Conditioning" },
          { time: "12:30", className: "Contrast Recovery", coach: "Lina", focus: "Reset" }
        ]
      }
    ],
    concierge: {
      title: "Performance concierge",
      body: "A lightweight inquiry widget pattern for members comparing plans, schedules, and goals.",
      messages: [
        { from: "member", text: "I want to lose weight without feeling wiped out." },
        { from: "coach", text: "We would start with three coached sessions, one recovery block, and weekly nutrition reviews." },
        { from: "member", text: "Can I train before work?" },
        { from: "coach", text: "Yes. First guided block starts at 05:45 and most members are out by 06:45." }
      ],
      bullets: ["Same-day callback", "Goal-based onboarding", "Plan recommendation in under 10 minutes"]
    }
  },
  coaches: {
    heading: "Coaches who cue, correct, and elevate the room.",
    body:
      "Each coach brings a distinct edge, but the delivery stays consistent: precise coaching, high standards, and a premium member experience.",
    items: [
      {
        name: "Maya Brooks",
        role: "Head Strength Coach",
        image:
          "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=1200&q=80",
        specialty: "Barbell strength and athletic mechanics",
        bio: "Builds strong lifters without sacrificing movement quality, confidence, or long-term resilience.",
        metrics: ["CSCS", "8 years coaching", "Lift lab lead"]
      },
      {
        name: "Noah Ramires",
        role: "Performance Coach",
        image:
          "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1200&q=80",
        specialty: "Conditioning systems and hybrid training",
        bio: "Programs fast, demanding sessions that raise work capacity while keeping progression structured.",
        metrics: ["HYROX prep", "12 classes / week", "Engine specialist"]
      },
      {
        name: "Lina Sato",
        role: "Mobility and Recovery",
        image:
          "https://images.unsplash.com/photo-1518611012118-fb4ea9c5d7f6?auto=format&fit=crop&w=1200&q=80",
        specialty: "Mobility flow, breathwork, and reset systems",
        bio: "Turns recovery into a performance asset, not an afterthought, for ambitious members with busy schedules.",
        metrics: ["Recovery lab", "Breathwork certified", "Reset programming"]
      },
      {
        name: "Zara Cole",
        role: "Transformation Coach",
        image:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
        specialty: "Body recomposition and accountability",
        bio: "Combines training structure, nutrition habits, and close check-ins to keep clients moving forward.",
        metrics: ["Client compliance lead", "Nutrition support", "Member success reviews"]
      }
    ]
  },
  memberships: {
    heading: "Memberships designed to match ambition.",
    body:
      "Plans stay clear, premium, and outcome-focused. The positioning sells confidence and service level, not discount logic.",
    items: [
      {
        name: "Momentum",
        price: "129 EUR",
        cadence: "/ month",
        badge: "Best for consistency",
        description: "Access to coached classes, open gym, and a structure that turns training into a habit.",
        perks: ["Unlimited classes", "Open gym access", "Monthly check-in", "Member app access"],
        note: "Ideal for members building their first stable routine."
      },
      {
        name: "Performance",
        price: "189 EUR",
        cadence: "/ month",
        badge: "Most popular",
        description: "The signature club plan with coaching, recovery access, and monthly progress reviews.",
        perks: ["Everything in Momentum", "Recovery lab access", "Goal review every 28 days", "Nutrition onboarding"],
        note: "Built for members who want visible progress and coaching support."
      },
      {
        name: "Black Label",
        price: "329 EUR",
        cadence: "/ month",
        badge: "High-touch coaching",
        description: "Private coaching support, premium recovery, and tighter accountability for ambitious targets.",
        perks: ["Everything in Performance", "2 PT sessions / month", "Priority scheduling", "Direct coach channel"],
        note: "For professionals and founders who want speed, structure, and white-glove support."
      }
    ]
  },
  transformations: {
    eyebrow: "Member results",
    title: "Before routine settles, the life around it starts to shift.",
    body:
      "The transformation section is framed like a performance story: where members started, what changed, and what the new baseline now feels like.",
    items: [
      {
        name: "Lucas, 36",
        duration: "14 weeks",
        image:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
        before: "Desk fatigue, inconsistent training, and low confidence under the bar.",
        after: "Four sessions a week, stronger posture, more energy, and a visible change in composition.",
        result: "Lean mass up, pain down, routine locked.",
        quote: "The biggest result was not the mirror. It was feeling switched on again.",
        stat: "+42% strength score"
      },
      {
        name: "Nadia, 29",
        duration: "12 weeks",
        image:
          "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
        before: "Cardio-heavy routine, little structure, and no accountability outside motivation.",
        after: "Three strength sessions, one recovery day, and nutrition habits that fit a packed schedule.",
        result: "Weight dropped, confidence climbed, energy stabilized.",
        quote: "The plan finally felt intelligent enough to keep doing.",
        stat: "-8.4 kg body weight"
      },
      {
        name: "Marco, 41",
        duration: "20 weeks",
        image:
          "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
        before: "High stress, poor sleep, and constant restart cycles with no real progression.",
        after: "Structured classes, better recovery, and measurable improvements in power output and focus.",
        result: "Training became the anchor for the rest of the week.",
        quote: "Forge gave me a system. That is why it worked.",
        stat: "Resting energy +31%"
      }
    ]
  },
  testimonials: {
    heading: "Social proof that feels earned, not decorative.",
    body:
      "The tone stays premium and direct. Members talk about coaching quality, energy, and the discipline the club helps them build.",
    items: [
      {
        quote: "I joined for the atmosphere and stayed because the coaching was exact. Every session feels intentional.",
        author: "Elena M.",
        role: "Creative lead · Performance plan",
        highlight: "Member for 11 months"
      },
      {
        quote: "This was the first gym that treated recovery and nutrition like part of the product, not an upsell.",
        author: "Daniel R.",
        role: "Founder · Black Label",
        highlight: "Body recomposition journey"
      },
      {
        quote: "The room has edge, but the coaching is personal. It is premium without becoming cold.",
        author: "Sara T.",
        role: "Consultant · Momentum",
        highlight: "Morning club regular"
      }
    ]
  },
  faq: {
    heading: "Questions people ask before they commit.",
    body:
      "Clear answers help the page convert without adding noise. The FAQ supports premium positioning while removing friction.",
    items: [
      {
        question: "Is Forge only for advanced members?",
        answer:
          "No. New members start with an onboarding screen, baseline metrics, and a coach recommendation so the plan fits their current level."
      },
      {
        question: "Do memberships include nutrition guidance?",
        answer:
          "Performance and Black Label include nutrition onboarding and review touchpoints. Momentum members can add coaching separately."
      },
      {
        question: "Do I need to pre-book every class?",
        answer:
          "Guided sessions are booked in the member app. Open gym windows and recovery access remain flexible across the week."
      },
      {
        question: "What makes the recovery offer different?",
        answer:
          "Recovery is integrated into the training system through mobility programming, contrast options, breath-led sessions, and coach check-ins."
      },
      {
        question: "Do you offer corporate or team memberships?",
        answer:
          "Yes. Forge can package team onboarding, leadership wellness blocks, and private class access for companies and groups."
      }
    ]
  },
  finalCta: {
    heading: "Build strength. Increase energy. Transform your routine.",
    body:
      "Use this demo as the direction for a high-end fitness brand: a stronger hero, clearer offers, premium motion, and a club story that feels current.",
    chips: ["Book a tour", "Start a 14-day reset", "Meet the coaching team", "Request this design system"],
    note: "More than a gym - a performance community."
  },
  footer: {
    tagline: "Forge Fitness Club turns training, recovery, and accountability into one premium digital story.",
    links: [
      { label: "Programs", href: "#programs" },
      { label: "Membership", href: "#membership" },
      { label: "Results", href: "#results" },
      { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "forge-fitness-club-demo" }) }
    ]
  }
};
