export type PremiumPortfolioProject = {
  title: string;
  category: string;
  year: string;
  image: string;
  alt: string;
  summary: string;
  detail: string;
  credits: string[];
};

export type PremiumPortfolioDemoDefinition = {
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
  };
  featuredProjects: {
    eyebrow: string;
    heading: string;
    body: string;
    items: PremiumPortfolioProject[];
  };
  studio: {
    eyebrow: string;
    heading: string;
    body: string;
    image: string;
    notes: string[];
  };
  approach: {
    eyebrow: string;
    heading: string;
    body: string;
    principles: Array<{ title: string; body: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
    details: Array<{ label: string; value: string }>;
  };
};

const projects: PremiumPortfolioProject[] = [
  {
    title: "Silent Residence",
    category: "Interior direction",
    year: "2025",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    alt: "Warm editorial interior with sculptural furniture",
    summary: "A restrained residential commission framed around texture, negative space, and controlled daylight.",
    detail:
      "The project preview is written like an editorial spread rather than a case-study spreadsheet. The image leads, the text supports, and the pacing leaves room for the work to breathe.",
    credits: ["Creative direction", "Interior styling", "Photography edit"]
  },
  {
    title: "Monograph 02",
    category: "Artist portfolio",
    year: "2024",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=80",
    alt: "Minimal studio composition with sculptural forms and light",
    summary: "A visual monograph for a design-led practice where sequencing mattered as much as the individual frames.",
    detail:
      "This preview block shows how a portfolio can surface project logic, material references, and artistic intent without falling into agency-style overexplanation.",
    credits: ["Visual identity", "Editorial sequencing", "Digital presentation"]
  },
  {
    title: "North Atlas",
    category: "Photography series",
    year: "2026",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
    alt: "Architectural bedroom with cinematic natural light",
    summary: "An image-first series where mood, framing, and rhythm were designed to carry the experience.",
    detail:
      "The layout gives each project enough room to feel collected and intentional. Captions, categories, and supporting notes are present, but they never overpower the imagery.",
    credits: ["Image curation", "Motion rhythm", "Launch-ready case framing"]
  },
  {
    title: "Frame Study",
    category: "Creative studio site",
    year: "2025",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
    alt: "Kitchen and living space with soft editorial composition",
    summary: "A digital showcase for a studio whose credibility depends on image selection, spacing, and presentation taste.",
    detail:
      "This project is used to demonstrate how strong grids, elegant motion, and restrained text can make a portfolio feel premium without becoming ornamental.",
    credits: ["Portfolio architecture", "UI refinement", "Case preview system"]
  }
];

export const premiumPortfolioDemo: PremiumPortfolioDemoDefinition = {
  slug: "portfolio-visual",
  serviceSlug: "portfolio-visual",
  demoTitle: "Premium Visual Portfolio Demo",
  demoDescription:
    "Image-led portfolio demo for creative studios, photographers, and design-led professionals with editorial composition, immersive galleries, and elegant motion.",
  quoteHref: "/quote?demo=portfolio-visual",
  backHref: "/catalogo",
  pageMeta: {
    businessName: "Noir Atelier",
    sector: "Creative studio and visual direction",
    styleVariant: "Editorial orbit portfolio",
    tagline: "A premium portfolio demo where the work dominates the experience and every transition reinforces taste.",
    intro:
      "Noir Atelier is positioned as a design-led studio for image-first professionals who need a portfolio that feels curated, atmospheric, and commercially credible without losing creative identity.",
    heroImage: projects[0].image,
    primaryCta: "Pedir este estilo de portfolio",
    secondaryCta: "Ver proyectos destacados"
  },
  navigation: [
    { label: "Projects", href: "#projects" },
    { label: "Previews", href: "#previews" },
    { label: "Studio", href: "#studio" },
    { label: "Approach", href: "#approach" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Image-led creative portfolio",
    title: "A portfolio built so the work feels curated, immersive, and unmistakably intentional.",
    statement: "The page moves like an editorial gallery: image first, copy second, with just enough structure to turn visual taste into trust.",
    description:
      "The reference direction here is spatial and cinematic, but adapted into a cleaner premium portfolio system for creative studios, photographers, artists, and design-led professionals.",
    badges: ["Immersive project gallery", "Curated project sequencing", "Editorial text rhythm", "Premium contact path"]
  },
  featuredProjects: {
    eyebrow: "Featured projects gallery",
    heading: "Large-format imagery, clean rhythm, and curated framing keep the work in control.",
    body:
      "This gallery is designed to feel immersive without collapsing into gimmicks. The images dominate, the crops stay clean, and the layout breathes properly across mobile and desktop.",
    items: projects
  },
  studio: {
    eyebrow: "Studio presentation",
    heading: "The author section adds context without pulling focus away from the portfolio itself.",
    body:
      "A strong visual portfolio still needs a point of view behind it. This block introduces the studio with the same editorial restraint as the projects: concise, specific, and aligned with the imagery.",
    image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1600&q=80",
    notes: [
      "Selected commissions instead of exhaustive archives",
      "Image sequencing guided by mood, not chronology",
      "A premium contact path for briefs, collaborations, and commissioned work"
    ]
  },
  approach: {
    eyebrow: "Approach and philosophy",
    heading: "The portfolio feels premium because it edits harder, moves cleaner, and says less.",
    body:
      "The philosophy section explains how the work is framed: careful selection, image-led storytelling, and motion that supports the eye rather than competing for attention.",
    principles: [
      {
        title: "Curate before you publish",
        body: "Only the work that supports the desired perception should appear. Editing is part of the brand, not a post-production detail."
      },
      {
        title: "Let images lead",
        body: "Text should deepen the reading of a project, not stand in front of it. The strongest portfolios trust the visual sequence."
      },
      {
        title: "Move with restraint",
        body: "Transitions add rhythm and atmosphere, but they stay light enough to keep the gallery elegant and usable."
      }
    ]
  },
  contact: {
    eyebrow: "Contact CTA",
    heading: "The close invites the right conversations: briefs, commissions, and collaborations with taste already established.",
    body:
      "The final CTA keeps the tone calm and premium. By this point the visitor has already understood the creative identity, the level of work, and the kind of projects the studio wants to attract.",
    bullets: [
      "Prepared for commissioned projects and creative collaborations",
      "Suitable for photographers, studios, artists, and design-led practices",
      "Structured to turn visual trust into better-fit inquiries"
    ],
    details: [
      { label: "Best fit", value: "Creative studios, photographers, artists, interior stylists" },
      { label: "Next step", value: "Private brief, portfolio review, or collaboration inquiry" },
      { label: "Delivery tone", value: "Editorial, image-led, and commercially credible" }
    ]
  }
};
