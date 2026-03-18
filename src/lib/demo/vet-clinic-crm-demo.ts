export type VetClinicCrmDemoDefinition = {
  kind: "vet-clinic-crm";
  slug: string;
  identifier: string;
  demoTitle: string;
  demoDescription: string;
  quoteHref: string;
  backHref: string;
  categoryId: string;
  categorySlug: string;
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
  showInHomeShowcase?: boolean;
  pageMeta: {
    businessName: string;
    sector: string;
    styleVariant: string;
    tagline: string;
    heroImage: string;
    primaryCta: string;
    secondaryCta: string;
    badge: string;
    title: string;
    intro: string;
    searchPlaceholder: string;
  };
  navigation: Array<{ label: string; value: string; href?: string }>;
  summaryCards: Array<{
    label: string;
    value: string;
    delta: string;
    tone: "primary" | "success" | "warning";
  }>;
  heroStats: Array<{ label: string; value: string }>;
  focusCards: Array<{
    title: string;
    body: string;
    tone: "navy" | "teal" | "mint";
  }>;
  schedule: {
    dayLabel: string;
    occupancy: string;
    waitTime: string;
    queueLabel: string;
    appointments: Array<{
      time: string;
      petName: string;
      owner: string;
      service: string;
      doctor: string;
      room: string;
      status: "Checked in" | "Ready" | "In treatment" | "Follow-up";
      tone: "sky" | "amber" | "emerald" | "slate";
    }>;
  };
  pets: Array<{
    name: string;
    species: string;
    breed: string;
    owner: string;
    nextVisit: string;
    risk: "Stable" | "Watch" | "Priority";
    plan: string;
  }>;
  reminders: Array<{
    title: string;
    detail: string;
    tone: "danger" | "warning" | "info";
  }>;
  staff: Array<{
    name: string;
    role: string;
    shift: string;
    load: string;
    specialty: string;
  }>;
  carePipeline: Array<{
    label: string;
    count: string;
    share: number;
    tone: "teal" | "blue" | "amber" | "slate";
  }>;
  recentHistory: Array<{
    petName: string;
    note: string;
    stamp: string;
    doctor: string;
  }>;
  metrics: Array<{
    label: string;
    value: string;
    progress: number;
  }>;
  supplyStatus: Array<{
    label: string;
    value: string;
    tone: "ok" | "watch";
  }>;
  activity: Array<{
    title: string;
    detail: string;
    stamp: string;
    tone: "teal" | "violet" | "amber";
  }>;
  quickActions: Array<{ label: string; detail: string }>;
};

export const vetClinicCrmDemo: VetClinicCrmDemoDefinition = {
  kind: "vet-clinic-crm",
  slug: "vet-clinic-crm-demo",
  identifier: "vet-clinic-crm-demo-2026",
  demoTitle: "Vet Clinic CRM Demo",
  demoDescription:
    "Dashboard interno para clinica veterinaria con sidebar, topbar, tarjetas KPI, agenda, pacientes, staff, alertas y actividad reciente en una composicion SaaS medica densa y pulida.",
  quoteHref: "/quote?demo=vet-clinic-crm-demo",
  backHref: "/catalogo",
  categoryId: "cat-veterinaria",
  categorySlug: "veterinaria",
  model: {
    id: "model-vet-clinic-crm",
    name: "Northstar Vet CRM",
    slug: "northstar-vet-crm",
    subtitle: "Dashboard / CRM para clinica veterinaria con agenda, pacientes, alertas, staff y control operativo.",
    description:
      "Pensado para clinicas veterinarias que quieren enseñar una direccion SaaS mucho mas creible, premium y operativa que una landing corporativa convencional.",
    visualStyle: "Veterinary SaaS dashboard",
    thumbnailImage:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1600&q=80",
    features: ["Dashboard CRM", "Agenda clinica", "Pacientes", "Alertas", "Equipo", "Metricas operativas"],
    ctaLabel: "Ver demo"
  },
  showInHomeShowcase: false,
  pageMeta: {
    businessName: "Northstar Veterinary Center",
    sector: "Veterinaria",
    styleVariant: "Veterinary SaaS dashboard",
    tagline: "Veterinary operations, patient records, appointments and staff coordination shaped like a premium CRM product.",
    heroImage:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Abrir demo",
    secondaryCta: "Solicitar algo similar",
    badge: "Demo interna · Veterinary CRM",
    title: "Un dashboard veterinario premium con ritmo CRM real y alta densidad operativa.",
    intro:
      "Inspirado muy de cerca en el benchmark de referencia: sidebar clara, topbar de producto, modulos ricos, jerarquia firme y una lectura de operaciones pensada para recepcion, veterinarios y coordinacion clinica.",
    searchPlaceholder: "Buscar mascota, propietario o historia clinica"
  },
  navigation: [
    { label: "Overview", value: "Overview", href: "#overview" },
    { label: "Patients", value: "246", href: "#patients" },
    { label: "Appointments", value: "18 today", href: "#appointments" },
    { label: "Staff", value: "12 active", href: "#staff" },
    { label: "Alerts", value: "4 open", href: "#alerts" }
  ],
  summaryCards: [
    { label: "Visits today", value: "18", delta: "+12% vs ayer", tone: "primary" },
    { label: "Revenue booked", value: "EUR 4.8k", delta: "+7% esta semana", tone: "success" },
    { label: "Avg. wait time", value: "09 min", delta: "-3 min", tone: "warning" },
    { label: "Follow-ups due", value: "11", delta: "3 prioridad alta", tone: "primary" }
  ],
  heroStats: [
    { label: "Active patients", value: "1,284" },
    { label: "Vaccination compliance", value: "94%" },
    { label: "Claims pending", value: "06" }
  ],
  focusCards: [
    {
      title: "Morning flow under control",
      body: "Recepcion estable, esperas contenidas y 6 revisiones preventivas ya confirmadas.",
      tone: "navy"
    },
    {
      title: "Surgery prep locked",
      body: "Theo y Mila tienen pruebas prequirurgicas revisadas y anestesia aprobada.",
      tone: "teal"
    },
    {
      title: "Retention signal",
      body: "12 familias estan listas para renovar plan wellness durante esta semana.",
      tone: "mint"
    }
  ],
  schedule: {
    dayLabel: "Tuesday, 13 Mar",
    occupancy: "86%",
    waitTime: "09 min",
    queueLabel: "4 pets waiting",
    appointments: [
      {
        time: "09:00",
        petName: "Luna",
        owner: "Marta Ruiz",
        service: "Annual wellness exam",
        doctor: "Dr. Vega",
        room: "Room 2",
        status: "Checked in",
        tone: "sky"
      },
      {
        time: "09:30",
        petName: "Theo",
        owner: "Javier Costa",
        service: "Dental cleaning follow-up",
        doctor: "Dr. Ibarra",
        room: "Dental",
        status: "Ready",
        tone: "amber"
      },
      {
        time: "10:15",
        petName: "Nala",
        owner: "Clara Medina",
        service: "Derm consult + labs",
        doctor: "Dr. Salas",
        room: "Room 4",
        status: "In treatment",
        tone: "emerald"
      },
      {
        time: "11:00",
        petName: "Rocky",
        owner: "Pablo Serra",
        service: "Post-op reassessment",
        doctor: "Dr. Vega",
        room: "Recovery",
        status: "Follow-up",
        tone: "slate"
      }
    ]
  },
  pets: [
    {
      name: "Milo",
      species: "Canine",
      breed: "Miniature Schnauzer",
      owner: "Paula Arce",
      nextVisit: "14 Mar · Vaccine booster",
      risk: "Stable",
      plan: "Wellness Plus"
    },
    {
      name: "Kiwi",
      species: "Feline",
      breed: "British Shorthair",
      owner: "Lucia Ferrer",
      nextVisit: "15 Mar · Nutrition review",
      risk: "Watch",
      plan: "Chronic kidney monitoring"
    },
    {
      name: "Bruno",
      species: "Canine",
      breed: "Golden Retriever",
      owner: "Diego Marin",
      nextVisit: "16 Mar · Post surgery check",
      risk: "Priority",
      plan: "Orthopedic recovery"
    },
    {
      name: "Olive",
      species: "Exotic",
      breed: "Mini Lop Rabbit",
      owner: "Sara Moreno",
      nextVisit: "18 Mar · Dental trim",
      risk: "Stable",
      plan: "Exotics plan"
    }
  ],
  reminders: [
    {
      title: "2 vaccine batches expire this Friday",
      detail: "Move first appointments to stock lot B-17 and notify pharmacy intake before 17:00.",
      tone: "danger"
    },
    {
      title: "Insurance claim missing attachment",
      detail: "Theo dental imaging still needs upload before insurer cut-off at 13:30.",
      tone: "warning"
    },
    {
      title: "Three care plans ready for renewal",
      detail: "Front desk can present monthly plan upgrade to Luna, Milo and Coco after consultation.",
      tone: "info"
    }
  ],
  staff: [
    {
      name: "Dr. Elena Vega",
      role: "Lead veterinarian",
      shift: "08:00 - 16:00",
      load: "6 consults",
      specialty: "Internal medicine"
    },
    {
      name: "Dr. Tomas Ibarra",
      role: "Dental & surgery",
      shift: "09:00 - 17:00",
      load: "3 procedures",
      specialty: "Oral surgery"
    },
    {
      name: "Noa Campos",
      role: "Head nurse",
      shift: "08:00 - 14:00",
      load: "2 pre-op + triage",
      specialty: "Anesthesia"
    },
    {
      name: "Vera Leon",
      role: "Reception lead",
      shift: "07:30 - 15:30",
      load: "18 arrivals",
      specialty: "Client coordination"
    }
  ],
  carePipeline: [
    { label: "Check-in", count: "04", share: 78, tone: "teal" },
    { label: "Consultation", count: "07", share: 62, tone: "blue" },
    { label: "Diagnostics", count: "03", share: 41, tone: "amber" },
    { label: "Discharge", count: "04", share: 56, tone: "slate" }
  ],
  recentHistory: [
    {
      petName: "Nala",
      note: "Skin scraping taken, cytology requested and hypoallergenic trial extended for 21 days.",
      stamp: "10 min ago",
      doctor: "Dr. Salas"
    },
    {
      petName: "Theo",
      note: "Healing on extraction sites looks clean. Home care instructions resent to owner portal.",
      stamp: "24 min ago",
      doctor: "Dr. Ibarra"
    },
    {
      petName: "Mila",
      note: "Pre-op bloodwork cleared. Surgery moved to 15:40 after fasting confirmation.",
      stamp: "46 min ago",
      doctor: "Noa Campos"
    }
  ],
  metrics: [
    { label: "Preventive care conversion", value: "72%", progress: 72 },
    { label: "Lab turnaround SLA", value: "91%", progress: 91 },
    { label: "Same-day discharge rate", value: "84%", progress: 84 },
    { label: "Medication adherence", value: "67%", progress: 67 }
  ],
  supplyStatus: [
    { label: "Critical meds", value: "Healthy", tone: "ok" },
    { label: "Surgical kits", value: "2 low stock", tone: "watch" },
    { label: "Diagnostics", value: "Calibrated", tone: "ok" },
    { label: "Cold chain", value: "Within range", tone: "ok" }
  ],
  activity: [
    {
      title: "Owner portal message sent",
      detail: "Dietary adjustment summary delivered to Kiwi's owner with refill reminder.",
      stamp: "09:14",
      tone: "teal"
    },
    {
      title: "Lab results reviewed",
      detail: "CBC and chemistry for Milo marked normal and moved to discharge packet.",
      stamp: "08:52",
      tone: "violet"
    },
    {
      title: "Urgent callback flagged",
      detail: "Rocky post-op swelling photo requires review before noon callback window closes.",
      stamp: "08:31",
      tone: "amber"
    }
  ],
  quickActions: [
    { label: "New appointment", detail: "Create slot and assign room" },
    { label: "Register patient", detail: "Open intake for new family" },
    { label: "Share discharge", detail: "Send instructions to portal" }
  ]
};
