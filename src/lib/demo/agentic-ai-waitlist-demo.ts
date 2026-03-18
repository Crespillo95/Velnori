export type AgenticAiWaitlistDemoDefinition = {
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
    description: string;
    aside: string;
    badges: string[];
    metrics: Array<{ value: string; label: string }>;
    previewStats: Array<{ label: string; value: string; tone: "cyan" | "pink" | "lime" }>;
    trustBar: string[];
  };
  valueProps: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; accent: string }>;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; metric: string; tags: string[] }>;
  };
  workflow: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: Array<{ step: string; title: string; body: string; outputs: string[] }>;
  };
  proof: {
    eyebrow: string;
    heading: string;
    body: string;
    metrics: Array<{ value: string; label: string; detail: string }>;
    testimonials: Array<{ quote: string; author: string; role: string }>;
    logos: string[];
  };
  waitlist: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
    note: string;
  };
  footer: {
    brandMark: string;
    statement: string;
    links: Array<{ label: string; href: string }>;
  };
};

export const agenticAiWaitlistDemo: AgenticAiWaitlistDemoDefinition = {
  slug: "agentic-ai-waitlist",
  serviceSlug: "agentic-ai-waitlist",
  demoTitle: "Agentic AI Waitlist Demo",
  demoDescription:
    "Futuristic waitlist landing for an agentic AI startup with glitch art direction, enterprise automation narrative, and early-access conversion flow.",
  quoteHref: "/quote?demo=agentic-ai-waitlist",
  backHref: "/catalogo",
  pageMeta: {
    businessName: "Axion Grid",
    sector: "Agentic AI",
    styleVariant: "Futuristic glitch waitlist landing",
    tagline: "Agentic AI startup landing built for early access, product reveal, and premium technical credibility.",
    intro:
      "Axion Grid is framed as an ambitious agentic AI startup that deploys governed autonomous operators across revenue, finance, support, and internal operations. The demo is built as a real launch-ready waitlist page: bold hero, strong product thesis, technical visual system, proof blocks, and repeated early-access conversion.",
    heroImage: "/demos/agentic-ai-waitlist-cover.svg",
    primaryCta: "Request early access",
    secondaryCta: "See the system"
  },
  navigation: [
    { label: "Value", href: "#value" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Workflow", href: "#workflow" },
    { label: "Proof", href: "#proof" },
    { label: "Waitlist", href: "#waitlist" }
  ],
  hero: {
    eyebrow: "Agentic execution platform",
    title: "The operating layer for autonomous work.",
    description:
      "Deploy AI operators that observe live context, decide inside policy, and execute multi-step workflows without waiting for human follow-up.",
    aside:
      "Built for companies that already know where the operational drag lives. Axion Grid turns fragmented SOPs, inboxes, tickets, and approvals into governed agent loops.",
    badges: ["Early access Q2", "Enterprise guardrails", "Multi-agent orchestration", "Human override by design"],
    metrics: [
      { value: "42%", label: "less manual follow-through across pilot workflows" },
      { value: "14", label: "agent cells active in staged rollout environments" },
      { value: "99.2%", label: "policy-compliant task execution in benchmark runs" }
    ],
    previewStats: [
      { label: "Live agents", value: "128", tone: "cyan" },
      { label: "Escalation rate", value: "4.3%", tone: "pink" },
      { label: "Time recovered", value: "31h / team", tone: "lime" }
    ],
    trustBar: ["SOC-ready audit trails", "Stack integrations: CRM, ERP, ticketing", "Operator console with human approvals"]
  },
  valueProps: {
    eyebrow: "New operating model",
    heading: "Autonomy is useful only when it can ship real work safely.",
    body:
      "The landing leans into a sharper narrative than generic AI pages: not copilots, not chat wrappers, but governed agent systems that move work forward across the business.",
    items: [
      {
        title: "Agentic by default",
        body: "Each flow is designed around observe-decide-execute loops, so the product feels like an operational system, not a chat surface with extra buttons.",
        accent: "Decision engines with action rights"
      },
      {
        title: "Built for operators",
        body: "The message is commercial and technical at once. It speaks to heads of ops, finance, revenue, and support who need outcomes, not AI theatre.",
        accent: "Business-first automation logic"
      },
      {
        title: "Glitch with discipline",
        body: "The visual language is intense, cyber, and high-end, but every signal still supports hierarchy, legibility, and conversion rhythm.",
        accent: "Premium product reveal energy"
      }
    ]
  },
  capabilities: {
    eyebrow: "Capabilities",
    heading: "One layer coordinating revenue, operations, and back-office execution.",
    body:
      "Capabilities are framed as production modules, each one showing where agentic execution creates measurable leverage inside a real business stack.",
    items: [
      {
        title: "Revenue recovery",
        body: "Agents watch pipeline drift, chase missing next steps, coordinate follow-up, and keep CRM records current without relying on manual clean-up.",
        metric: "22% faster stage progression",
        tags: ["CRM", "Email", "Task routing"]
      },
      {
        title: "Support resolution",
        body: "Classify requests, propose actions, trigger workflows, and escalate exceptions with full context preserved for the human team.",
        metric: "61% automated resolution pathing",
        tags: ["Ticketing", "Knowledge", "Escalations"]
      },
      {
        title: "Finance follow-through",
        body: "Close invoice gaps, chase approvals, detect blocked handoffs, and keep collections or procurement loops moving under policy.",
        metric: "3.1x faster approval cycles",
        tags: ["ERP", "Approvals", "Audit trail"]
      },
      {
        title: "Cross-functional orchestration",
        body: "Coordinate agents across departments so one workflow can gather data, write back to systems, notify owners, and close the loop automatically.",
        metric: "11 systems connected per pilot",
        tags: ["API triggers", "State memory", "Operator inbox"]
      }
    ]
  },
  workflow: {
    eyebrow: "How it works",
    heading: "Observe the stack. Decide inside policy. Execute with traceability.",
    body:
      "The flow section is written like a real product system. It shows how context is ingested, how decisions are bounded, and how actions remain reviewable.",
    steps: [
      {
        step: "01",
        title: "Context ingestion",
        body: "Axion Grid reads events from your systems, resolves entity context, and maps each workflow against the right goals, constraints, and escalation rules.",
        outputs: ["Event stream", "Entity memory", "Policy envelope"]
      },
      {
        step: "02",
        title: "Agent planning",
        body: "Specialized agents break work into actions, assign confidence, request approval when needed, and select the cleanest path to completion.",
        outputs: ["Task graph", "Confidence scoring", "Human checkpoints"]
      },
      {
        step: "03",
        title: "Execution and reporting",
        body: "Actions are executed across your stack, the result is written back to source systems, and every decision remains visible in the operator console.",
        outputs: ["System actions", "Audit timeline", "Outcome telemetry"]
      }
    ]
  },
  proof: {
    eyebrow: "Proof and traction",
    heading: "Designed to look like a company already inside serious conversations.",
    body:
      "Proof is visual and numeric. The page uses pilot metrics, operator outcomes, and partner marks to create trust without turning the landing into enterprise wallpaper.",
    metrics: [
      {
        value: "9",
        label: "pilot teams in controlled rollout",
        detail: "Structured across finance ops, support, RevOps, and internal workflow automation."
      },
      {
        value: "$2.8M",
        label: "workflow value under active orchestration",
        detail: "Used here as a business-facing metric to ground the ambition of the product."
      },
      {
        value: "7m",
        label: "median time to first autonomous action",
        detail: "Signals speed to value while keeping the claim within believable product territory."
      }
    ],
    testimonials: [
      {
        quote:
          "It felt like we finally had an operating layer between our team and the work that kept slipping through the cracks.",
        author: "Mara Solis",
        role: "VP Operations, Northline Freight"
      },
      {
        quote:
          "The difference was not a nicer assistant. It was an agent system that kept pushing the workflow forward until it was actually closed.",
        author: "Evan Kade",
        role: "Head of Revenue Systems, Alt Meridian"
      }
    ],
    logos: ["Northline", "Alt Meridian", "Vesper Health", "Halcyon Ops", "GlyphWare"]
  },
  waitlist: {
    eyebrow: "Early access",
    heading: "Join the next cohort before autonomous ops becomes table stakes.",
    body:
      "The final block keeps the pressure on conversion with a sharper ask: teams that want early access, not casual newsletter signups. It still feels premium, product-led, and credible.",
    bullets: [
      "Priority review for teams with live workflows and integration requirements",
      "Private product walkthrough plus sandbox access",
      "Operator readiness checklist included in the intro call"
    ],
    note: "Current rollout window: 32 early-access seats reserved for teams running multi-step workflows at meaningful volume."
  },
  footer: {
    brandMark: "AXION/GRID",
    statement: "Governed autonomous execution for teams that need real work completed, not just predicted.",
    links: [
      { label: "Capabilities", href: "#capabilities" },
      { label: "Workflow", href: "#workflow" },
      { label: "Waitlist", href: "#waitlist" },
      { label: "Request proposal", href: "/quote?demo=agentic-ai-waitlist" }
    ]
  }
};
