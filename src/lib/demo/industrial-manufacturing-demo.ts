export type IndustrialManufacturingDemoDefinition = {
  kind: "industrial-manufacturing";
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
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    chips: string[];
    stats: Array<{ value: string; label: string }>;
  };
  overview: {
    eyebrow: string;
    heading: string;
    body: string;
    metrics: Array<{ label: string; value: string; detail: string }>;
    pillars: Array<{ title: string; body: string }>;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ code: string; title: string; body: string; note: string }>;
  };
  plant: {
    eyebrow: string;
    heading: string;
    body: string;
    zones: Array<{ name: string; body: string }>;
    indicators: Array<{ label: string; value: string }>;
  };
  sectors: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; emphasis: string }>;
  };
  quality: {
    eyebrow: string;
    heading: string;
    body: string;
    standards: string[];
    metrics: Array<{ value: string; label: string }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: Array<{ step: string; title: string; body: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    details: Array<{ label: string; value: string }>;
    bullets: string[];
  };
  footer: {
    tagline: string;
    address: string;
    email: string;
    phone: string;
    links: Array<{ label: string; href: string }>;
  };
};

export const industrialManufacturingDemo: IndustrialManufacturingDemoDefinition = {
  kind: "industrial-manufacturing",
  slug: "industrial-manufacturing-plant",
  identifier: "manufacturing-demo-industrial-plant",
  demoTitle: "Industrial Manufacturing Plant Demo",
  demoDescription:
    "Corporate-industrial website demo for a manufacturing plant with a structured B2B layout, plant credibility, capabilities, sectors served, and quality-driven conversion.",
  categoryId: "cat-fabricacion-industrial",
  categorySlug: "fabricacion-industrial",
  quoteHref: "/quote?demo=industrial-manufacturing-plant",
  backHref: "/catalogo",
  model: {
    id: "model-industrial-manufacturing-plant",
    name: "Industrial Manufacturing Plant Demo",
    slug: "industrial-manufacturing-plant",
    subtitle: "Corporate manufacturing website for industrial plants, OEM supply, and technical production partners",
    description:
      "A modern industrial-corporate demo with benchmark-inspired composition, a dark grid hero, facility credibility, production capabilities, and a serious B2B contact path.",
    visualStyle: "Modern industrial corporate",
    thumbnailImage: "/demos/industrial-manufacturing-plant-cover.svg",
    coverImage: "/demos/industrial-manufacturing-plant-cover.svg",
    features: ["Machining", "Fabrication", "Quality", "Plant", "OEM"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Asteron Manufacturing Group",
    sector: "Industrial manufacturing",
    styleVariant: "Modern industrial corporate",
    tagline: "Integrated production partner for machined, formed and assembled industrial components.",
    intro:
      "Asteron Manufacturing Group is presented as a serious production partner for OEMs, equipment makers and infrastructure suppliers that need repeatable quality, operational control and a credible plant-led commercial front.",
    heroImage: "/demos/industrial-manufacturing-plant-cover.svg",
    primaryCta: "Pedir propuesta",
    secondaryCta: "Explore the Plant"
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Plant", href: "#plant" },
    { label: "Quality", href: "#quality" },
    { label: "Process", href: "#process" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Production partner for OEM and industrial programs",
    title: "Precision Manufacturing Built For Production-Grade Programs",
    statement:
      "A structured industrial landing page designed to make plant capability, process discipline and commercial reliability clear within the first screen.",
    description:
      "The visual direction is benchmarked to a modern manufacturing template: a white corporate header, a dark grid hero, a dominant plant visual, and section flow built around capability, infrastructure, quality and contact confidence.",
    chips: ["CNC machining", "Sheet metal & forming", "Assembly & kitting", "ISO-led quality systems"],
    stats: [
      { value: "42", label: "Production cells" },
      { value: "18.5k sqm", label: "Integrated plant footprint" },
      { value: "96h", label: "Pilot samples on qualified parts" }
    ]
  },
  overview: {
    eyebrow: "Plant overview",
    heading: "One manufacturing organisation, from engineering review to released shipment.",
    body:
      "The plant section is structured to reduce a common B2B concern: supplier fragmentation. Asteron is positioned as a single industrial partner able to take technical drawings, stabilise production, document quality and deliver repeatable supply.",
    metrics: [
      {
        label: "Programs supported",
        value: "120+",
        detail: "Running components, repeat orders and custom industrial references across medium and high-mix production."
      },
      {
        label: "Typical tolerance range",
        value: "+/- 0.02 mm",
        detail: "Machined references controlled through first-article inspection, in-process checks and final metrology."
      },
      {
        label: "Dispatch model",
        value: "Domestic + EU",
        detail: "Batch shipping, kanban replenishment and managed logistics windows for industrial buyers."
      }
    ],
    pillars: [
      {
        title: "Program control",
        body: "RFQ, technical feasibility, pilot approval and serial production are presented as one managed flow instead of disconnected departments."
      },
      {
        title: "Visible infrastructure",
        body: "The page shows cells, inspection standards, production footprint and planning cadence early to reinforce operational seriousness."
      },
      {
        title: "Commercial clarity",
        body: "Instead of generic marketing claims, the copy speaks to buyers, operations teams and sourcing managers evaluating supplier fit."
      }
    ]
  },
  capabilities: {
    eyebrow: "Capabilities",
    heading: "Capabilities are framed by what industrial buyers actually need to qualify.",
    body:
      "Each block is written with technical-commercial clarity: what the plant does, how it is controlled and where it creates value in an industrial supply chain.",
    items: [
      {
        code: "01",
        title: "CNC Machining",
        body: "Milled and turned components in carbon steel, stainless, aluminium and engineering polymers for assemblies where tolerance stability matters.",
        note: "Prototype, pilot and repeat production"
      },
      {
        code: "02",
        title: "Sheet Metal & Forming",
        body: "Laser cutting, bending and fabrication workflows for housings, brackets, guards and structural sub-components with controlled revision management.",
        note: "Small-medium batch programs"
      },
      {
        code: "03",
        title: "Surface Finishing",
        body: "Deburring, blasting, coating coordination and cosmetic control organised to support appearance, corrosion performance and assembly readiness.",
        note: "Industrial finish consistency"
      },
      {
        code: "04",
        title: "Assembly & Kitting",
        body: "Mechanical sub-assemblies, hardware insertion, labelled kits and documented packaging for customers that want fewer handoffs before dispatch.",
        note: "Traceable packing and dispatch"
      }
    ]
  },
  plant: {
    eyebrow: "Plant and infrastructure",
    heading: "The facility is presented as a real operating environment, not a generic corporate wrapper.",
    body:
      "The layout mirrors the benchmark rhythm: plant information is not buried. It is surfaced as a proof layer with cells, planning, inspection and support functions laid out in a direct and credible way.",
    zones: [
      {
        name: "Machining hall",
        body: "Dedicated CNC clusters for repeatable part families, first-off validation and controlled machine scheduling."
      },
      {
        name: "Fabrication bay",
        body: "Cutting, forming and weld-prep operations positioned for short internal transfer times and clear revision control."
      },
      {
        name: "Inspection lab",
        body: "CMM, handheld measurement, gauge management and release documentation tied to each production lot."
      },
      {
        name: "Assembly and dispatch",
        body: "Final verification, labelled packaging, route planning and shipment preparation for domestic and European supply routes."
      }
    ],
    indicators: [
      { label: "Feasibility response", value: "24h for standard RFQs" },
      { label: "Planning cadence", value: "Weekly MPS + daily production boards" },
      { label: "Documentation", value: "FAI, control plans, PPAP-ready packs" }
    ]
  },
  sectors: {
    eyebrow: "Industries served",
    heading: "A clear view of where the plant fits in the market improves buyer confidence.",
    body:
      "The sectors section works as qualification copy. It signals the type of industrial buyer, the type of production environment and the types of parts the organisation is built to support.",
    items: [
      {
        title: "Mobility and transport",
        body: "Precision brackets, housings, fixtures and machined references for suppliers serving vehicle systems, e-mobility and transport equipment.",
        emphasis: "Repeatability and controlled revisions"
      },
      {
        title: "Industrial equipment",
        body: "Component supply for conveyors, automation modules, heavy-duty machinery and serviceable equipment assemblies.",
        emphasis: "Mixed-volume industrial part families"
      },
      {
        title: "Energy and infrastructure",
        body: "Fabricated and machined parts for enclosures, support systems, utility assets and infrastructure maintenance programs.",
        emphasis: "Durability and documentation"
      },
      {
        title: "Packaging and process lines",
        body: "Frames, mounts, guards and technical sub-assemblies for packaging, handling and processing systems that need stable supplier response.",
        emphasis: "Assembly-ready delivery"
      }
    ]
  },
  quality: {
    eyebrow: "Quality and standards",
    heading: "Quality is positioned as a working system with standards, records and release discipline.",
    body:
      "The quality block is deliberately commercial and technical at the same time. It reassures buyers that Asteron has the routines, documentation and inspection culture expected from a production supplier.",
    standards: [
      "ISO 9001:2015 certified quality management",
      "Control plans, FMEA and measurement studies",
      "First-article inspection and lot traceability",
      "PPAP-ready documentation for qualified programs",
      "Supplier and material certification tracking",
      "Corrective action workflow with 8D response logic"
    ],
    metrics: [
      { value: "99.2%", label: "On-time release across active production programs" },
      { value: "<48h", label: "Containment response for urgent quality escalations" },
      { value: "100%", label: "Lot traceability on serial and pilot dispatches" }
    ]
  },
  process: {
    eyebrow: "Process",
    heading: "The commercial sequence is built around how industrial sourcing decisions are actually made.",
    body:
      "The page closes the credibility loop by showing a practical path from drawing review to shipment. This keeps the site usable for RFQs, supplier onboarding and partner conversations.",
    steps: [
      {
        step: "01",
        title: "Technical review",
        body: "The team checks drawings, materials, tolerances, finishes and expected annual volume before confirming production route and lead time."
      },
      {
        step: "02",
        title: "Pilot and approval",
        body: "Samples, first-article data and any required documentation are prepared to validate manufacturability before release into repeat production."
      },
      {
        step: "03",
        title: "Serial production",
        body: "Work orders, capacity planning, in-process controls and revision handling are kept visible to maintain stable throughput."
      },
      {
        step: "04",
        title: "Inspection and dispatch",
        body: "Final checks, packing standards, labels and shipping windows are aligned so the customer receives parts that are usable on arrival."
      }
    ]
  },
  contact: {
    eyebrow: "Commercial contact",
    heading: "The CTA is written for procurement, engineering and business development conversations.",
    body:
      "The final section keeps the tone B2B and direct. It invites a drawing package, a plant capability discussion or a quotation request without sounding like a generic marketing funnel.",
    details: [
      { label: "Plant", value: "Bilbao industrial corridor, Spain" },
      { label: "Commercial desk", value: "RFQ response within one business day" },
      { label: "Best fit", value: "OEM suppliers, equipment makers, industrial sourcing teams" }
    ],
    bullets: [
      "Share drawings, quantities and target timing for a faster technical review",
      "Commercial response framed around feasibility, capacity and documentation scope",
      "Plant visit or remote capability review available for qualified opportunities"
    ]
  },
  footer: {
    tagline: "Modern manufacturing systems for industrial buyers who need capacity, control and confidence.",
    address: "Parque Industrial Norte, Bilbao, Spain",
    email: "sales@asteron-manufacturing.demo",
    phone: "+34 944 20 18 42",
    links: [
      { label: "Capabilities", href: "#capabilities" },
      { label: "Plant", href: "#plant" },
      { label: "Quality", href: "#quality" },
      { label: "Process", href: "#process" },
      { label: "Contacto", href: "#contact" }
    ]
  }
};
