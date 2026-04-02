export type PremiumInteriorProject = {
  title: string;
  location: string;
  category: string;
  year: string;
  image: string;
  alt: string;
  summary: string;
  detail: string;
};

export type PremiumInteriorArchitectureDemoDefinition = {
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
  projects: {
    eyebrow: string;
    heading: string;
    body: string;
    items: PremiumInteriorProject[];
  };
  philosophy: {
    eyebrow: string;
    heading: string;
    body: string;
    image: string;
    notes: string[];
  };
  services: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; note: string }>;
  };
  approach: {
    eyebrow: string;
    heading: string;
    body: string;
    blocks: Array<{ before: string; after: string; caption: string }>;
  };
  trust: {
    eyebrow: string;
    heading: string;
    body: string;
    mentions: string[];
    testimonials: Array<{ quote: string; author: string; role: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
    details: Array<{ label: string; value: string }>;
  };
};

const projects: PremiumInteriorProject[] = [
  {
    title: "Casa Calder",
    location: "Madrid",
    category: "Residential interior design",
    year: "2025",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
    alt: "Warm luxury living room with sculptural seating and natural light",
    summary: "A residential project framed around calm material contrast, warm light, and highly controlled composition.",
    detail:
      "The website presents the project as a measured visual sequence: atmosphere first, detail second, and only then the explanatory layer. It feels more like an editorial monograph than a sales deck.",
  },
  {
    title: "Atelier Norte",
    location: "Barcelona",
    category: "Studio renovation",
    year: "2024",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
    alt: "Architectural bedroom interior with soft stone palette",
    summary: "A studio conversion where proportion, texture, and restraint were used to create a more inhabitable luxury feel.",
    detail:
      "This preview shows how project pages can balance image-led storytelling with just enough context to clarify the firm’s level of thinking and execution.",
  },
  {
    title: "Axis Loft",
    location: "Valencia",
    category: "Architecture and fit-out",
    year: "2026",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
    alt: "Minimal kitchen and interior with warm wood and stone finish",
    summary: "A project used to demonstrate sequence, before/after clarity, and a more premium inquiry path for design-led clients.",
    detail:
      "The site uses this case to show transition from raw condition to finished spatial atmosphere without overcrowding the project with technical noise.",
  }
];

export const premiumInteriorArchitectureDemo: PremiumInteriorArchitectureDemoDefinition = {
  slug: "web-interiorismo-arquitectura",
  serviceSlug: "web-interiorismo-arquitectura",
  demoTitle: "Premium Interior Architecture Demo",
  demoDescription:
    "Minimal editorial demo for interior design and architecture firms with refined project storytelling, calm spacing, and a premium consultation path.",
  quoteHref: "/quote?demo=web-interiorismo-arquitectura",
  backHref: "/catalogo",
  pageMeta: {
    businessName: "Atelier Luma",
    sector: "Interior design and architecture studio",
    styleVariant: "Minimal architectural editorial",
    tagline: "A premium studio website for firms that need projects, taste, and inquiry conversion to coexist without friction.",
    intro:
      "Atelier Luma is positioned as a refined interior architecture practice where project imagery leads, typography stays controlled, and the commercial path feels as calm and considered as the spaces themselves.",
    heroImage: projects[0].image,
    primaryCta: "Solicitar una consulta privada",
    secondaryCta: "Ver proyectos seleccionados"
  },
  navigation: [
    { label: "Projects", href: "#projects" },
    { label: "Studio", href: "#studio" },
    { label: "Services", href: "#services" },
    { label: "Approach", href: "#approach" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Interiorism and architecture",
    title: "A studio site where spatial taste, project clarity, and quiet confidence lead the experience.",
    statement: "The visual direction is calm, minimal, and image-driven, with enough editorial structure to support premium positioning and better-fit inquiries.",
    description:
      "The benchmark influence here is a restrained commerce-like elegance adapted for a design studio: soft neutral contrast, large-format imagery, clear white space, and a rhythm that never competes with the work.",
    badges: ["Image-first project pages", "Neutral premium palette", "Studio positioning with restraint", "Inquiry flow for qualified consultations"],
    metrics: [
      { value: "12", label: "Projects shown with full editorial sequence" },
      { value: "3", label: "Core studio service lines" },
      { value: "1", label: "Calm consultation path throughout the site" }
    ]
  },
  projects: {
    eyebrow: "Featured projects",
    heading: "Projects are presented with more air, stronger crops, and a quieter sense of luxury.",
    body:
      "The portfolio section avoids dense case-study behaviour. Projects are framed with image-led pacing, measured captions, and a stronger feeling of space across all breakpoints.",
    items: projects
  },
  philosophy: {
    eyebrow: "Studio philosophy",
    heading: "The studio section explains the point of view without flattening the emotional weight of the work.",
    body:
      "This block introduces the firm through principles of light, materiality, and proportion. The writing stays concise so the site preserves calm visual control.",
    image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1800&q=80",
    notes: [
      "Projects chosen for coherence, not volume",
      "Material detail used as part of the digital identity",
      "Consultation flow designed for residential and boutique commercial inquiries"
    ]
  },
  services: {
    eyebrow: "Services",
    heading: "Service lines are described with the same restraint as the rest of the studio.",
    body:
      "Instead of a broad list, the site keeps services disciplined and premium: residential interiors, architectural renovation, and design direction for selected spaces.",
    items: [
      {
        title: "Residential interiors",
        body: "Spatial planning, material direction, furnishing layers, and project storytelling for homes that need more than a decorative presentation.",
        note: "Presented for clients who value atmosphere, detail, and a more tailored process."
      },
      {
        title: "Architecture and renovation",
        body: "A clearer digital presentation for studios handling structural rethinking, interior architecture, and integrated renovation work.",
        note: "Useful when the firm needs to show both taste and technical depth without becoming clinical."
      },
      {
        title: "Creative direction for space",
        body: "Positioning, visual language, and photography direction for studios whose work depends on how space is edited and presented.",
        note: "Keeps the site commercially useful while preserving a design-led tone."
      }
    ]
  },
  approach: {
    eyebrow: "Design approach",
    heading: "Before and after blocks clarify transformation without sacrificing elegance.",
    body:
      "The approach section uses transformation language and project logic instead of decorative filler. It helps the user understand what changes when the studio is involved.",
    blocks: [
      {
        before: "Spaces shown as raw inventory, flat photography, or loosely ordered documentation.",
        after: "Projects sequenced through mood, material, and lived atmosphere with a clearer narrative arc.",
        caption: "The digital experience starts to reflect the studio’s actual level of taste."
      },
      {
        before: "Service pages that explain process but fail to make the studio feel distinctive or premium.",
        after: "A more controlled editorial flow where projects and process reinforce each other.",
        caption: "The visitor understands both the work and the way of thinking behind it."
      },
      {
        before: "Contact handled as a generic form at the bottom of a portfolio.",
        after: "A consultation CTA that feels private, measured, and aligned with a premium studio relationship.",
        caption: "Inquiry quality improves because the whole site has filtered the visitor beforehand."
      }
    ]
  },
  trust: {
    eyebrow: "Testimonials and mentions",
    heading: "Trust is built through selected recognition and calm client language, not volume or noise.",
    body:
      "This section mixes quiet press-style mentions with short testimonials that sound like design clients, not marketing scripts.",
    mentions: ["AD Selection 2025", "Diseño Interior feature", "Private residential referrals", "Boutique hospitality shortlist"],
    testimonials: [
      {
        quote:
          "The site finally made the studio feel as composed as the work itself. Clients arrived already understanding the level of detail and care.",
        author: "Lucía Bernal",
        role: "Founder, residential design practice"
      },
      {
        quote:
          "It feels calm, precise, and much more premium. The projects have space to speak, and the inquiry flow now matches the quality of the studio.",
        author: "Marco Vidal",
        role: "Architect and creative director"
      }
    ]
  },
  contact: {
    eyebrow: "Consultation CTA",
    heading: "The closing section invites a project conversation with the same refinement as the portfolio.",
    body:
      "The CTA stays discreet but clear. By the end of the page, the visitor has already seen the firm’s visual standards, project range, and approach, so the next step can remain calm and intentional.",
    bullets: [
      "Private consultation for residential or boutique commercial projects",
      "Prepared for architecture, interior design, and creative direction inquiries",
      "Built to convert visual trust into higher-quality project briefs"
    ],
    details: [
      { label: "Best fit", value: "Interior design studios, architects, boutique residential firms" },
      { label: "Next step", value: "Private consultation, project brief, or studio introduction" },
      { label: "Tone", value: "Minimal, editorial, and quietly premium" }
    ]
  }
};
