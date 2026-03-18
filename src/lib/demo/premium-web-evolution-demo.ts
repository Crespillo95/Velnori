export type PremiumWebEvolutionDemoDefinition = {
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
    supportCard: {
      eyebrow: string;
      title: string;
      body: string;
      bullets: string[];
      note: string;
    };
  };
  included: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; bullets: string[] }>;
  };
  cycles: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ cycle: string; title: string; body: string; outputs: string[] }>;
  };
  enhancements: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; metric: string; category: string }>;
  };
  care: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ id: "monitoring" | "fixes" | "performance" | "content"; title: string; body: string; bullets: string[] }>;
  };
  plans: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ name: string; cadence: string; focus: string; bullets: string[]; note: string }>;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
  };
};

export const premiumWebEvolutionDemo: PremiumWebEvolutionDemoDefinition = {
  slug: "mantenimiento-evolucion-web",
  serviceSlug: "mantenimiento-evolucion-web",
  demoTitle: "Web Maintenance And Evolution Demo",
  demoDescription:
    "Premium post-launch support demo for continuous website improvements, feature expansion, monitoring, performance care, and structured monthly evolution.",
  quoteHref: "/quote?demo=mantenimiento-evolucion-web",
  backHref: "/catalogo",
  pageMeta: {
    businessName: "Continuum Web Care",
    sector: "Post-launch website support",
    styleVariant: "Premium technical continuity service",
    tagline: "A premium support and evolution page for teams that need their website to stay healthy, current, and commercially useful after launch.",
    intro:
      "Continuum Web Care is positioned as an ongoing partnership for active brands that already have a live site and need technical maintenance, structured iterations, new pages, and quieter long-term improvements without turning every change into a new project.",
    heroImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=80",
    primaryCta: "Solicitar soporte continuo",
    secondaryCta: "Ver el ciclo mensual"
  },
  navigation: [
    { label: "Included", href: "#included" },
    { label: "Cycles", href: "#cycles" },
    { label: "Enhancements", href: "#enhancements" },
    { label: "Care", href: "#care" },
    { label: "Plans", href: "#plans" }
  ],
  hero: {
    eyebrow: "Post-launch support and evolution",
    title: "A website should keep improving after launch, not drift into technical debt and slow commercial decay.",
    statement: "Designed for brands that want continuity, reliable technical care, and a cleaner path for monthly improvements.",
    description:
      "The page frames maintenance as a strategic, design-aware, and technically reliable service. It is not emergency-only support. It is structured evolution: fixes, updates, monitoring, new sections, performance tuning, and roadmap-based improvements.",
    badges: ["Monthly roadmap", "Feature and page expansion", "Monitoring and fixes", "Design and technical continuity"],
    stats: [
      { value: "48h", label: "Typical response window for planned support requests" },
      { value: "1", label: "Shared owner for design, UX, and technical follow-through" },
      { value: "Monthly", label: "Review rhythm for priorities, releases, and next iterations" }
    ],
    supportCard: {
      eyebrow: "Current support mode",
      title: "Ongoing care for websites that already matter to the business.",
      body:
        "This demo sells the value of a website partner who can maintain, improve, and expand an existing platform without the friction of restarting every few weeks from zero.",
      bullets: [
        "Bug fixes, technical upkeep, and monitored releases",
        "New pages, campaigns, modules, and UX refinements",
        "Performance, content, and conversion improvements over time"
      ],
      note: "The service is structured around continuity and iteration, not isolated one-off tasks without context."
    }
  },
  included: {
    eyebrow: "What is included",
    heading: "The service combines support, technical care, and commercial evolution in one continuous line.",
    body:
      "Instead of splitting maintenance, design tweaks, and technical updates into disconnected requests, the relationship is framed as one operating layer that keeps the website healthy and useful.",
    items: [
      {
        title: "Technical maintenance",
        body: "The live site is kept stable through updates, safe releases, small fixes, dependency attention, and ongoing issue review.",
        bullets: ["Bug fixing", "Technical reviews", "Safer release handling"]
      },
      {
        title: "UX and content iteration",
        body: "Pages, CTAs, layouts, and message blocks evolve as the business learns, campaigns shift, or new offers need to go live quickly.",
        bullets: ["Page refinements", "Content updates", "Conversion-focused adjustments"]
      },
      {
        title: "Expansion without chaos",
        body: "New sections, landing pages, feature additions, and internal tooling can be introduced without breaking the system already in place.",
        bullets: ["New modules", "Campaign pages", "Feature growth on the same base"]
      }
    ]
  },
  cycles: {
    eyebrow: "Typical improvement cycles",
    heading: "A clear monthly cycle keeps support predictable, reduces urgency-driven work, and makes progress visible.",
    body:
      "The benchmark direction suggests momentum and systems thinking. This demo adapts that into a support rhythm built around review, build, release, and measurement.",
    items: [
      {
        cycle: "Cycle 01",
        title: "Review and prioritization",
        body: "Open issues, business needs, campaign requests, and technical observations are translated into a practical backlog instead of a vague task pile.",
        outputs: ["Priority list", "Scope for the month", "Clear owner on each item"]
      },
      {
        cycle: "Cycle 02",
        title: "Build and QA",
        body: "Changes are produced with enough design and technical care to preserve the site’s quality while still moving at support speed.",
        outputs: ["Page or module updates", "Technical fixes", "QA before release"]
      },
      {
        cycle: "Cycle 03",
        title: "Release and monitor",
        body: "Updates are published carefully, checked in production, and reviewed for any regressions, missed states, or follow-up opportunities.",
        outputs: ["Controlled deploy", "Post-release checks", "Stable rollout"]
      },
      {
        cycle: "Cycle 04",
        title: "Measure and roll forward",
        body: "Performance, usability, and business feedback guide the next set of improvements so the site keeps evolving with purpose.",
        outputs: ["Next actions", "Observed gains", "New roadmap input"]
      }
    ]
  },
  enhancements: {
    eyebrow: "Examples of ongoing enhancements",
    heading: "Evolution work becomes easier to sell when visitors can picture the kinds of improvements that keep shipping.",
    body:
      "This section shows realistic post-launch work: not abstract maintenance, but visible outputs that improve the platform month after month.",
    items: [
      {
        category: "Campaign expansion",
        title: "New landing pages for offers or launches",
        body: "A live site can keep opening new revenue paths without rebuilding the whole platform for every campaign.",
        metric: "1-2 new launch pages / quarter"
      },
      {
        category: "Performance",
        title: "Front-end and technical polish",
        body: "Improvements to speed, asset handling, forms, and interaction details keep the experience feeling cared for rather than neglected.",
        metric: "Faster pages, fewer regressions"
      },
      {
        category: "Content systems",
        title: "New CMS blocks and editorial patterns",
        body: "The site gains flexibility over time, making updates easier for the team without compromising the visual system.",
        metric: "Reusable content blocks added"
      },
      {
        category: "Conversion",
        title: "Refined CTA paths and page structure",
        body: "As the offer evolves, the website can sharpen navigation, form logic, and key commercial pages to improve clarity and response.",
        metric: "Lower friction on key pages"
      }
    ]
  },
  care: {
    eyebrow: "Monitoring, fixes, performance, updates",
    heading: "Reliable support needs visible care pillars, not vague promises to ‘be available’.",
    body:
      "The service is framed around four operating areas that make the website safer, cleaner, and more commercially resilient between larger strategic projects.",
    items: [
      {
        id: "monitoring",
        title: "Monitoring and issue awareness",
        body: "The site is watched for breakages, form failures, content issues, and structural problems before they compound.",
        bullets: ["Surface problems early", "Protect live flows", "Keep visibility on site health"]
      },
      {
        id: "fixes",
        title: "Fast, disciplined fixes",
        body: "Small bugs and regressions are resolved with context, not as isolated panic patches that create more mess later.",
        bullets: ["Safer changes", "Quicker cleanup", "Less recurring friction"]
      },
      {
        id: "performance",
        title: "Performance and technical hygiene",
        body: "Page weight, loading behavior, form reliability, and front-end polish are treated as part of ongoing service quality.",
        bullets: ["Healthier loading", "Lower friction", "Better baseline over time"]
      },
      {
        id: "content",
        title: "Content and operational updates",
        body: "Text, offers, campaigns, sections, and internal updates can ship without waiting for a full redesign cycle.",
        bullets: ["Faster content changes", "Active marketing support", "More useful site after launch"]
      }
    ]
  },
  plans: {
    eyebrow: "Engagement model",
    heading: "Support plans are presented as practical operating models, not inflated retainers with vague scope.",
    body:
      "The plan section explains how support can be structured depending on website maturity, release volume, and internal team needs.",
    items: [
      {
        name: "Care",
        cadence: "Light monthly support",
        focus: "For stable websites that need dependable upkeep, content changes, and a smaller stream of improvements.",
        bullets: ["Essential maintenance", "Minor UX and content updates", "Monthly review and release batch"],
        note: "Best when the platform is relatively stable but cannot be left unattended."
      },
      {
        name: "Growth",
        cadence: "Active monthly evolution",
        focus: "For brands shipping new offers, campaigns, and modules regularly while keeping quality high.",
        bullets: ["Regular page and feature work", "Technical care plus design iteration", "Roadmap-based monthly progress"],
        note: "Built for active marketing and a website that keeps moving."
      },
      {
        name: "Embedded",
        cadence: "Priority support partnership",
        focus: "For teams that want a smaller external product/design/dev layer without hiring the full capability in-house.",
        bullets: ["Faster turnaround", "Wider support scope", "Closer product and growth involvement"],
        note: "Suitable when the website is a central commercial asset, not a side channel."
      }
    ]
  },
  finalCta: {
    eyebrow: "Final CTA",
    heading: "The website does not stop being a business asset once it goes live.",
    body:
      "This closing section positions ongoing support as the difference between a site that stays commercially sharp and one that slowly becomes outdated, inconsistent, and harder to trust.",
    bullets: [
      "Structured monthly support instead of reactive patchwork",
      "One partner for design sense, UX care, and technical follow-through",
      "A cleaner path for fixes, updates, launches, and long-term evolution"
    ]
  }
};
