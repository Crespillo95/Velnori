type LibraryStat = {
  value: string;
  label: string;
};

type LibraryBook = {
  slug: string;
  title: string;
  author: string;
  shelf: string;
  discipline: string;
  year: string;
  pages: string;
  rating: string;
  reviews: string;
  summary: string;
  whyRead: string;
  curatorNote: string;
  review: string;
  takeaways: string[];
  themes: string[];
  cover: {
    base: string;
    glow: string;
    ink: string;
    accent: string;
  };
};

type ReadingPath = {
  title: string;
  note: string;
  books: string[];
};

export type CuratedLibraryDemoDefinition = {
  kind: "curated-library-editorial";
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
    badges: string[];
    stats: LibraryStat[];
    searchPlaceholder: string;
  };
  books: LibraryBook[];
  principles: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ title: string; body: string }>;
  };
  readingPaths: {
    eyebrow: string;
    heading: string;
    body: string;
    items: ReadingPath[];
  };
  membership: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const libraryScene =
  "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=80";

export const curatedLibraryDemo: CuratedLibraryDemoDefinition = {
  kind: "curated-library-editorial",
  slug: "curated-library-platform",
  identifier: "curated-library-platform-aster-archive-2026",
  demoTitle: "Curated Library Platform Demo",
  demoDescription:
    "Editorial library platform demo with a warm premium interface, guided browsing, book spread detail, and a stronger curatorial point of view than a generic books marketplace.",
  categoryId: "cat-editorial-platforms",
  categorySlug: "editorial-platforms",
  quoteHref: "/quote?demo=curated-library-platform",
  backHref: "/catalogo",
  model: {
    id: "model-aster-archive",
    name: "Aster Archive",
    slug: "aster-archive",
    subtitle: "Editorial library platform with a guided browsing system, strong book art direction, and detail spreads that feel curated rather than transactional.",
    description:
      "Built for reading clubs, cultural platforms, publishers, think tanks, or recommendation products that need a warmer, more selective way to organise books, ideas, and discovery.",
    visualStyle: "Warm editorial library",
    thumbnailImage: libraryScene,
    coverImage: libraryScene,
    features: ["Search and filters", "Editorial spread detail", "Curatorial notes", "Reading paths"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Aster Archive",
    sector: "Curated editorial platform",
    styleVariant: "Warm editorial library",
    tagline: "A private-feeling library for people who read to sharpen judgment, widen taste, and think longer.",
    intro:
      "Aster Archive imagines a modern reading platform where every title is selected with intent, the browsing rhythm feels deliberate, and the interface behaves more like a curated shelf than an online bookstore.",
    heroImage: libraryScene,
    primaryCta: "Solicitar una plataforma similar",
    secondaryCta: "Explorar la biblioteca"
  },
  navigation: [
    { label: "Library", href: "#library" },
    { label: "Detail", href: "#detail" },
    { label: "Why this library", href: "#principles" },
    { label: "Subscribe", href: "#subscribe" }
  ],
  hero: {
    eyebrow: "Aster Archive / Curated books for modern thinkers",
    title: "A reading platform where selection matters as much as search.",
    statement:
      "The product feels like a private shelf assembled by editorial judgment: warm paper tones, strong book presence, and a browsing flow designed to invite discovery instead of scroll fatigue.",
    description:
      "The benchmark influence is translated here into a cleaner publishing-grade system: search in the masthead, a central open-book detail view, premium book cards, and a library rhythm that makes every title feel chosen on purpose.",
    badges: ["Strategy", "Philosophy", "Psychology", "Design", "Science", "History"],
    stats: [
      { value: "12", label: "Essential titles arranged like a living reading table" },
      { value: "6", label: "Shelves that organise the library by discipline and reading intent" },
      { value: "1", label: "Monthly editorial memo for readers who want the next selection" }
    ],
    searchPlaceholder: "Search titles, authors, themes"
  },
  books: [
    {
      slug: "the-long-horizon",
      title: "The Long Horizon",
      author: "Adrian Vale",
      shelf: "Strategy",
      discipline: "Long-term thinking",
      year: "2024",
      pages: "318 pages",
      rating: "4.9",
      reviews: "328",
      summary:
        "A calm, unsentimental guide to making decisions on ten-year timelines when the market around you keeps demanding weekly drama.",
      whyRead:
        "Read it when short-term noise is starting to distort important choices. The book resets the reader around duration, compounding, and selective action.",
      curatorNote:
        "One of the cleanest fictional business books in the library because it refuses urgency theatre and makes patience sound active rather than passive.",
      review:
        "Lean, exact, and unusually adult in tone. It is less about ambition than about building the emotional discipline required to keep it coherent over time.",
      takeaways: [
        "Durable strategy is often a subtraction exercise, not a search for more optionality.",
        "Most costly decisions feel harmless precisely because they are reversible in the short term.",
        "Compounding belongs to trust, habits, and distribution just as much as it belongs to capital."
      ],
      themes: ["Long-termism", "Decision making", "Wealth"],
      cover: {
        base: "#304b3f",
        glow: "#d9bb63",
        ink: "#f6f0e4",
        accent: "#101714"
      }
    },
    {
      slug: "maps-for-inner-weather",
      title: "Maps for Inner Weather",
      author: "Mara Solis",
      shelf: "Psychology",
      discipline: "Emotional literacy",
      year: "2025",
      pages: "274 pages",
      rating: "4.8",
      reviews: "205",
      summary:
        "An elegant psychology title about mood, stress, and narrative bias, written for readers who want practical clarity without self-help cliches.",
      whyRead:
        "Useful when the issue is not information but interpretation. It offers a sharper vocabulary for understanding what the mind is doing under pressure.",
      curatorNote:
        "This is where the shelf becomes warmer. It brings tenderness without losing rigor and gives the library psychological range.",
      review:
        "Measured and humane. The book earns credibility by avoiding formula while still leaving the reader with tools they can use the same week.",
      takeaways: [
        "Feelings are data, but only after they have been named with enough precision.",
        "Stress narrows interpretation before it narrows options.",
        "Self-knowledge improves when observation becomes less moral and more specific."
      ],
      themes: ["Behavior", "Attention", "Meaning"],
      cover: {
        base: "#6c7c90",
        glow: "#f2d9a7",
        ink: "#fff8ec",
        accent: "#253246"
      }
    },
    {
      slug: "quiet-systems",
      title: "Quiet Systems",
      author: "Nina Orlov",
      shelf: "Design",
      discipline: "Systems design",
      year: "2023",
      pages: "296 pages",
      rating: "4.7",
      reviews: "187",
      summary:
        "A design book about infrastructure, interfaces, and invisible consistency, written for product teams that want coherence without decorative excess.",
      whyRead:
        "Read it when taste has become fragmented across too many screens, voices, or internal opinions. It brings the conversation back to pattern and restraint.",
      curatorNote:
        "It justifies why this library exists at all: because clarity is often built through editing, cadence, and the courage to make fewer louder decisions.",
      review:
        "Restrained in the best way. It reads like a systems notebook from someone who has seen enough complexity to stop admiring it.",
      takeaways: [
        "Consistency is a trust mechanism before it is a visual one.",
        "The quietest interface is often the one with the strongest internal rules.",
        "Good systems reduce explanation because they carry intent in the form."
      ],
      themes: ["Design", "Systems", "Craft"],
      cover: {
        base: "#1d2d40",
        glow: "#c5b173",
        ink: "#f4efe8",
        accent: "#a0b4bf"
      }
    },
    {
      slug: "republic-of-doubt",
      title: "Republic of Doubt",
      author: "Elias Rowan",
      shelf: "Philosophy",
      discipline: "Political philosophy",
      year: "2022",
      pages: "341 pages",
      rating: "4.8",
      reviews: "244",
      summary:
        "A philosophical examination of certainty, institutions, and civic judgment in an age that rewards instant moral confidence.",
      whyRead:
        "Best for readers who want philosophy that still feels close to public life. It sharpens the relationship between humility and responsibility.",
      curatorNote:
        "Every serious library needs one book that slows down intellectual posturing. This is that title here.",
      review:
        "Dense but lucid. It asks more from the reader than the average culture book, and that is precisely why it feels worth keeping on the shelf.",
      takeaways: [
        "Doubt becomes civic virtue when it increases care instead of paralysis.",
        "Institutions fail slowly first in language and only later in law.",
        "Maturity is knowing when conviction needs friction."
      ],
      themes: ["Power", "Institutions", "Meaning"],
      cover: {
        base: "#572b2a",
        glow: "#e6bf8f",
        ink: "#fff1e6",
        accent: "#230c0d"
      }
    },
    {
      slug: "the-evidence-habit",
      title: "The Evidence Habit",
      author: "Jonas Firth",
      shelf: "Science",
      discipline: "Scientific thinking",
      year: "2025",
      pages: "257 pages",
      rating: "4.6",
      reviews: "172",
      summary:
        "A compact book about how evidence should change judgment, especially for people working in teams, markets, and public narratives.",
      whyRead:
        "Ideal when conviction has started to outrun proof. It is about learning to update without turning every opinion into mush.",
      curatorNote:
        "Not flashy, but indispensable. It gives the shelf an empirical spine and keeps the business books from drifting into mythology.",
      review:
        "Crisp and highly reusable. The prose is plain, but that plainness becomes part of the argument.",
      takeaways: [
        "A method is only scientific if it can survive contact with disconfirming data.",
        "Updating is a strength signal inside serious organisations.",
        "The best readers learn to separate narrative elegance from factual weight."
      ],
      themes: ["Science", "Decision making", "Systems"],
      cover: {
        base: "#445847",
        glow: "#f0d287",
        ink: "#f7f4eb",
        accent: "#132017"
      }
    },
    {
      slug: "cities-of-memory",
      title: "Cities of Memory",
      author: "Clara Benet",
      shelf: "History",
      discipline: "Urban history",
      year: "2021",
      pages: "389 pages",
      rating: "4.8",
      reviews: "196",
      summary:
        "A cultural history of how cities preserve, erase, and stage their own memory through architecture, rituals, and stories.",
      whyRead:
        "For readers who like history that still changes how they see the street outside. It is rich, visual, and deeply attentive to place.",
      curatorNote:
        "The shelf needed one book that expands the frame beyond business and self-optimisation. This does it with atmosphere and intelligence.",
      review:
        "An immersive history book with genuine visual memory. It makes archives, facades, and civic myths feel newly alive.",
      takeaways: [
        "Cities remember through repetition long before they remember through monuments.",
        "Preservation is always a story about what a culture wants to sound like later.",
        "Urban taste is a political language disguised as decoration."
      ],
      themes: ["History", "Design", "Culture"],
      cover: {
        base: "#a25f42",
        glow: "#ffd9a6",
        ink: "#fff4eb",
        accent: "#522514"
      }
    },
    {
      slug: "wealth-without-hurry",
      title: "Wealth Without Hurry",
      author: "Leon Varga",
      shelf: "Business",
      discipline: "Capital and ownership",
      year: "2024",
      pages: "286 pages",
      rating: "4.9",
      reviews: "421",
      summary:
        "A book about wealth as a design problem: pace, incentives, ownership, and the emotional cost of chasing the wrong kind of scale.",
      whyRead:
        "Strong for founders, operators, and readers tired of aggressive money language. It treats wealth as architecture, not spectacle.",
      curatorNote:
        "This is one of the platform anchors because it carries the same tone the interface wants: selective, calm, and unseduced by noise.",
      review:
        "One of the sharpest invented books in the library. The argument is commercial without sounding extractive, which is rare.",
      takeaways: [
        "Ownership matters most when it buys timing, not status.",
        "Bad incentives force unnecessary speed into otherwise healthy systems.",
        "Wealth compounds best where trust and optionality meet."
      ],
      themes: ["Wealth", "Long-termism", "Ownership"],
      cover: {
        base: "#4a392d",
        glow: "#dfba77",
        ink: "#f8f1e3",
        accent: "#18110e"
      }
    },
    {
      slug: "the-human-signal",
      title: "The Human Signal",
      author: "Soren Hale",
      shelf: "Psychology",
      discipline: "Communication",
      year: "2023",
      pages: "264 pages",
      rating: "4.7",
      reviews: "158",
      summary:
        "A study of how tone, pacing, and framing shape trust in rooms where the facts alone are not enough.",
      whyRead:
        "Recommended for leaders, writers, and anyone who already knows that message quality depends on delivery as much as content.",
      curatorNote:
        "It strengthens the shelf for readers who care about influence but have no appetite for manipulation manuals.",
      review:
        "A useful bridge between psychology and rhetoric. The voice is clear, and the examples stay grounded in real human stakes.",
      takeaways: [
        "People often judge safety from rhythm before they judge accuracy from content.",
        "Clarity travels faster when it carries emotional proportion.",
        "Authority is a signal shaped by timing as much as by expertise."
      ],
      themes: ["Communication", "Behavior", "Leadership"],
      cover: {
        base: "#7c4d3d",
        glow: "#f3c68d",
        ink: "#fff3e7",
        accent: "#2b1610"
      }
    },
    {
      slug: "friction-and-grace",
      title: "Friction and Grace",
      author: "Theo Ainsworth",
      shelf: "Leadership",
      discipline: "Executive judgement",
      year: "2026",
      pages: "301 pages",
      rating: "4.8",
      reviews: "114",
      summary:
        "A leadership book about what happens when standards, empathy, and pace are asked to coexist inside one organisation.",
      whyRead:
        "A strong read for people managing teams that have outgrown charisma and now need structure, candour, and durable culture.",
      curatorNote:
        "The title earns its place because it feels managerial without collapsing into management cliches.",
      review:
        "Direct, slightly severe, and more mature than most books in the category. It keeps returning to responsibility instead of performative inspiration.",
      takeaways: [
        "Good culture is often the residue of repeated hard conversations handled well.",
        "Empathy without standards creates confusion instead of trust.",
        "Grace in leadership is usually a function of preparation."
      ],
      themes: ["Leadership", "Culture", "Decision making"],
      cover: {
        base: "#293647",
        glow: "#d9c28c",
        ink: "#fbf6ec",
        accent: "#101722"
      }
    },
    {
      slug: "the-architecture-of-attention",
      title: "The Architecture of Attention",
      author: "Simone Hart",
      shelf: "Design",
      discipline: "Attention design",
      year: "2025",
      pages: "248 pages",
      rating: "4.7",
      reviews: "131",
      summary:
        "A cross between design criticism and practical media theory about how products shape concentration, pace, and mental texture.",
      whyRead:
        "Perfect when you want a clearer standard for what respectful digital products should feel like in the hand and in the mind.",
      curatorNote:
        "This book quietly explains the whole direction of the demo: softness, whitespace, cadence, and visual intention all in one argument.",
      review:
        "Beautifully structured. It is more about tempo than productivity, and that makes it unusually resonant.",
      takeaways: [
        "Attention is guided by texture, not just by hierarchy.",
        "Interfaces teach users how hurried they are allowed to feel.",
        "Refinement is often the removal of needless cognitive motion."
      ],
      themes: ["Attention", "Design", "Technology"],
      cover: {
        base: "#32463d",
        glow: "#f0d19a",
        ink: "#fff9ef",
        accent: "#15231d"
      }
    },
    {
      slug: "the-seventh-measure",
      title: "The Seventh Measure",
      author: "Helena Moura",
      shelf: "Strategy",
      discipline: "Market judgment",
      year: "2022",
      pages: "332 pages",
      rating: "4.6",
      reviews: "149",
      summary:
        "A strategy book about what conventional metrics fail to capture when organisations try to judge quality, risk, and long-term relevance.",
      whyRead:
        "Read it when dashboards are abundant but conviction is thin. It gives language to what experienced operators often sense before they can prove it.",
      curatorNote:
        "The shelf needs titles that reward second readings. This is one of them because its core idea keeps expanding under pressure.",
      review:
        "Thoughtful and occasionally demanding. The best sections sit exactly between numbers and intuition.",
      takeaways: [
        "A metric becomes dangerous when it is easier to optimise than to interpret.",
        "Experienced judgment often notices degradation before reporting does.",
        "Quality hides in lagging variables until a culture learns how to look earlier."
      ],
      themes: ["Strategy", "Systems", "Judgment"],
      cover: {
        base: "#4d5235",
        glow: "#e8c874",
        ink: "#fff8ea",
        accent: "#1c1f12"
      }
    },
    {
      slug: "rooms-for-thinking",
      title: "Rooms for Thinking",
      author: "Iris Laurent",
      shelf: "History",
      discipline: "Intellectual culture",
      year: "2026",
      pages: "279 pages",
      rating: "4.8",
      reviews: "92",
      summary:
        "A cultural essay on libraries, salons, private studies, and the physical environments that have shaped serious reading across centuries.",
      whyRead:
        "For anyone building not just a library but a mood around reading. It helps explain why place still matters in digital culture.",
      curatorNote:
        "This is the emotional key to the whole concept. It turns a collection of books into a spatial and cultural idea.",
      review:
        "Warm, tactile, and unusually atmospheric. The writing makes architecture feel like an intellectual tool.",
      takeaways: [
        "Reading rooms are technologies of attention as much as shelves are technologies of storage.",
        "Atmosphere changes what kinds of thoughts feel possible.",
        "Private spaces have often protected the most public ideas."
      ],
      themes: ["History", "Attention", "Culture"],
      cover: {
        base: "#6f5841",
        glow: "#f3d8a4",
        ink: "#fff7ee",
        accent: "#25170e"
      }
    }
  ],
  principles: {
    eyebrow: "Why this library",
    heading: "The product is organised by editorial judgement, not by inventory pressure.",
    body:
      "Aster Archive is designed to feel like a refined recommendation platform where the interface helps readers decide what deserves time, not just what is available to click next.",
    items: [
      {
        title: "Selection before scale",
        body:
          "The library does not try to look infinite. It uses pace, whitespace, and rationale so each title arrives with more weight and less marketplace fatigue."
      },
      {
        title: "Discovery with structure",
        body:
          "Readers can move by title, author, shelf, or theme, but the navigation still feels composed. Search accelerates browsing without flattening the editorial tone."
      },
      {
        title: "Detail that feels worth opening",
        body:
          "Each book expands into a spread with reason, review, themes, and a curator note so the act of clicking feels like opening a recommendation, not a product SKU."
      }
    ]
  },
  readingPaths: {
    eyebrow: "Reading paths",
    heading: "Three curated routes through the shelf for different kinds of readers.",
    body:
      "These pathways make the platform feel guided and alive. They are especially useful for turning a static catalogue into an editorial product with repeat visits.",
    items: [
      {
        title: "For founders who need longer timelines",
        note: "A path built around restraint, ownership, and cleaner judgment when the surrounding market rewards noise.",
        books: ["The Long Horizon", "Wealth Without Hurry", "The Seventh Measure"]
      },
      {
        title: "For readers rebuilding depth and focus",
        note: "A sequence for people who want to repair attention, emotional vocabulary, and a calmer relationship with information.",
        books: ["Maps for Inner Weather", "The Architecture of Attention", "Rooms for Thinking"]
      },
      {
        title: "For taste-makers, editors, and system builders",
        note: "A shelf for those shaping products, spaces, or institutions and wanting a stronger language for coherence.",
        books: ["Quiet Systems", "Cities of Memory", "Republic of Doubt"]
      }
    ]
  },
  membership: {
    eyebrow: "Editorial CTA",
    heading: "Turn the library into an ongoing product with a monthly reading memo.",
    body:
      "The closing section is designed to support subscription, saved lists, or member access without breaking the calm editorial character of the demo.",
    bullets: [
      "Monthly essay introducing one essential title and two supporting reads",
      "Saved shelf interactions for readers building their own stack",
      "A premium CTA system that fits recommendation products, clubs, or cultural platforms"
    ],
    primaryCta: "Solicitar una demo parecida",
    secondaryCta: "Suscribirse al memo"
  },
  footer: {
    tagline: "Aster Archive is a fictional editorial platform built as a premium demo for curated reading products.",
    links: [
      { label: "Library", href: "#library" },
      { label: "Book detail", href: "#detail" },
      { label: "Why this library", href: "#principles" },
      { label: "Subscribe", href: "#subscribe" }
    ]
  }
};
