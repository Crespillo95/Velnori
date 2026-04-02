import type { Locale } from "@/lib/i18n/config";
import { pickLocalized } from "@/lib/i18n/dictionary";

type FitnessDemoContent = {
  seo: {
    title: string;
    description: string;
  };
  nav: ReadonlyArray<{ label: string; href: string }>;
  topBar: {
    backLabel: string;
    primaryCta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    offer: string;
    primaryCta: string;
    secondaryCta: string;
    statFootnote: string;
    heroCards: ReadonlyArray<{
      label: string;
      value: string;
      detail: string;
    }>;
    quickFacts: ReadonlyArray<string>;
  };
  trustBar: ReadonlyArray<string>;
  memberships: {
    eyebrow: string;
    title: string;
    description: string;
    guarantee: string;
    plans: ReadonlyArray<{
      name: string;
      badge: string;
      price: number;
      cadence: string;
      description: string;
      features: ReadonlyArray<string>;
      featured?: boolean;
      note: string;
      cta: string;
    }>;
  };
  classes: {
    eyebrow: string;
    title: string;
    description: string;
    items: ReadonlyArray<{
      name: string;
      tag: string;
      detail: string;
      meta: string;
    }>;
  };
  schedule: {
    eyebrow: string;
    title: string;
    description: string;
    tabLabel: string;
    coachPrompt: string;
    contactCta: string;
    days: ReadonlyArray<{
      value: string;
      label: string;
      highlight: string;
      detail: string;
      sessions: ReadonlyArray<{
        time: string;
        name: string;
        coach: string;
        focus: string;
      }>;
    }>;
  };
  coaches: {
    eyebrow: string;
    title: string;
    description: string;
    items: ReadonlyArray<{
      name: string;
      role: string;
      specialty: string;
      bio: string;
      image: string;
      chips: ReadonlyArray<string>;
    }>;
  };
  results: {
    eyebrow: string;
    title: string;
    description: string;
    stories: ReadonlyArray<{
      name: string;
      duration: string;
      headline: string;
      beforeLabel: string;
      before: string;
      afterLabel: string;
      after: string;
      result: string;
    }>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    items: ReadonlyArray<{
      quote: string;
      author: string;
      role: string;
      highlight: string;
    }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: ReadonlyArray<{
      question: string;
      answer: string;
    }>;
  };
  trial: {
    eyebrow: string;
    title: string;
    description: string;
    formIntroEyebrow: string;
    formIntroText: string;
    messageLabel: string;
    messagePlaceholder: string;
    expectationText: string;
    submitLabel: string;
    successTitle: string;
    sideCardTitle: string;
    sideCardBody: string;
    sideCardBullets: ReadonlyArray<string>;
  };
  location: {
    eyebrow: string;
    title: string;
    description: string;
    addressLabel: string;
    address: string;
    hoursLabel: string;
    hours: string;
    contactLabel: string;
    contact: string;
    details: ReadonlyArray<string>;
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

const contentByLocale = {
  es: {
    seo: {
      title: "Web para gimnasio boutique | Demo premium fitness en Madrid",
      description:
        "Demo bilingüe para gimnasio o centro fitness con membresías, horarios, clases, entrenadores, prueba inicial y enfoque claro a conversión local."
    },
    nav: [
      { label: "Membresías", href: "#membresias" },
      { label: "Clases", href: "#clases" },
      { label: "Horarios", href: "#horarios" },
      { label: "Coaches", href: "#coaches" },
      { label: "Prueba", href: "#prueba" }
    ],
    topBar: {
      backLabel: "Volver al catálogo",
      primaryCta: "Pedir prueba"
    },
    hero: {
      eyebrow: "Forge Club · Chamberí, Madrid",
      title: "Entrena con estructura. Quédate por los resultados.",
      description:
        "Un club de entrenamiento premium para personas que quieren fuerza, energía y constancia sin perder tiempo en rutinas improvisadas. Clases guiadas, coaching cercano y una experiencia de club que convierte desde la primera visita.",
      offer: "Prueba de 7 días + evaluación inicial incluida para nuevas altas este mes.",
      primaryCta: "Solicitar prueba",
      secondaryCta: "Ver membresías",
      statFootnote: "Club abierto de 06:00 a 22:30 · parking concertado · duchas y zona recovery.",
      heroCards: [
        { label: "Miembros activos", value: "2.8k", detail: "Rutinas guiadas, open gym y seguimiento real." },
        { label: "Clases por semana", value: "96", detail: "Fuerza, conditioning, movilidad y sesiones express." },
        { label: "Retención", value: "91%", detail: "La experiencia está diseñada para crear hábito." }
      ],
      quickFacts: ["Fuerza", "Body recomposition", "Personal training", "Recovery"]
    },
    trustBar: ["Primera visita guiada", "Plan recomendado en menos de 10 min", "Alta flexible sin permanencia anual"],
    memberships: {
      eyebrow: "Membresías",
      title: "Planes claros para quien quiere avanzar, no improvisar.",
      description:
        "La oferta prioriza claridad, sensación premium y siguiente paso directo. Cada plan deja claro qué incluye, para quién encaja y qué resultado acelera.",
      guarantee: "Sin letra pequeña: recomendamos el plan según objetivo, disponibilidad y nivel actual.",
      plans: [
        {
          name: "Base",
          badge: "Entrada inteligente",
          price: 89,
          cadence: "/ mes",
          description: "Para quien quiere empezar con buen ritmo, acceso amplio y una estructura fácil de mantener.",
          features: ["Open gym ilimitado", "4 clases guiadas al mes", "Evaluación inicial", "App de seguimiento"],
          note: "Ideal para volver a entrenar con consistencia.",
          cta: "Quiero probar"
        },
        {
          name: "Rendimiento",
          badge: "Plan recomendado",
          price: 149,
          cadence: "/ mes",
          description: "El plan principal del club: clases ilimitadas, seguimiento periódico y acceso completo a la experiencia.",
          features: ["Clases ilimitadas", "Open gym", "Revisión quincenal", "Acceso a zona recovery"],
          featured: true,
          note: "La mejor combinación entre coaching, ritmo semanal y progreso visible.",
          cta: "Unirme ahora"
        },
        {
          name: "Elite",
          badge: "Acompañamiento premium",
          price: 229,
          cadence: "/ mes",
          description: "Para objetivos ambiciosos con soporte más cercano, prioridad de agenda y sesiones 1:1 incluidas.",
          features: ["Todo lo de Rendimiento", "2 sesiones PT al mes", "Canal directo con coach", "Nutrición inicial"],
          note: "Pensado para profesionales con poco margen para fallar.",
          cta: "Hablar con un coach"
        }
      ]
    },
    classes: {
      eyebrow: "Clases y servicios",
      title: "Descubrimiento de clases pensado para convertir en membresía.",
      description:
        "La arquitectura comercial combina entrenamiento guiado, servicios complementarios y motivos claros para volver durante la semana.",
      items: [
        {
          name: "Strength Lab",
          tag: "Fuerza guiada",
          detail: "Bloques de fuerza con técnica cuidada, progresión semanal y feedback constante del coach.",
          meta: "55 min · hasta 12 personas"
        },
        {
          name: "Hybrid Conditioning",
          tag: "Alta energía",
          detail: "Circuitos intensos para capacidad cardiovascular, potencia y gasto calórico bien programado.",
          meta: "45 min · intensidad media-alta"
        },
        {
          name: "Mobility Reset",
          tag: "Recovery",
          detail: "Movilidad, respiración y descarga para mantener el cuerpo fresco y seguir entrenando sin romper ritmo.",
          meta: "40 min · baja fatiga"
        },
        {
          name: "Personal Training",
          tag: "1:1",
          detail: "Sesiones privadas orientadas a técnica, recomposición corporal o vuelta al entrenamiento con confianza.",
          meta: "50 min · por objetivos"
        }
      ]
    },
    schedule: {
      eyebrow: "Horarios",
      title: "Disponibilidad real para mañanas tempranas, mediodía y tarde.",
      description:
        "El horario está diseñado para facilitar la decisión: ver huecos, entender intensidad y detectar rápido la clase que mejor encaja con tu ritmo.",
      tabLabel: "Días destacados del club",
      coachPrompt: "¿No sabes qué clase te conviene? Te orientamos según objetivo y horario.",
      contactCta: "Quiero recomendación",
      days: [
        {
          value: "monday",
          label: "Lunes",
          highlight: "Fuerza superior",
          detail: "Empieza la semana con trabajo estructurado y mucha adherencia.",
          sessions: [
            { time: "06:15", name: "Strength Lab", coach: "Maya", focus: "Fuerza" },
            { time: "14:15", name: "Express Burn", coach: "Noah", focus: "Metabólico" },
            { time: "19:30", name: "Hybrid Conditioning", coach: "Zara", focus: "Cardio + fuerza" }
          ]
        },
        {
          value: "wednesday",
          label: "Miércoles",
          highlight: "Pierna + core",
          detail: "Sesiones técnicas con buen equilibrio entre rendimiento y recuperación.",
          sessions: [
            { time: "07:00", name: "Lower Body Club", coach: "Maya", focus: "Pierna" },
            { time: "13:30", name: "Core Express", coach: "Lina", focus: "Core" },
            { time: "20:00", name: "Mobility Reset", coach: "Lina", focus: "Recovery" }
          ]
        },
        {
          value: "friday",
          label: "Viernes",
          highlight: "Potencia + comunidad",
          detail: "Final fuerte de semana con sesiones exigentes y mucho ambiente de club.",
          sessions: [
            { time: "06:30", name: "Power Sprint", coach: "Noah", focus: "Potencia" },
            { time: "18:30", name: "Team WOD", coach: "Zara", focus: "Comunidad" },
            { time: "20:15", name: "Stretch & Reset", coach: "Lina", focus: "Descarga" }
          ]
        }
      ]
    },
    coaches: {
      eyebrow: "Equipo",
      title: "Coaches visibles, cercanos y preparados para sostener el progreso.",
      description:
        "La confianza no sale de una promesa abstracta. Sale de mostrar bien al equipo, sus especialidades y la forma en la que acompañan al miembro.",
      items: [
        {
          name: "Maya Brooks",
          role: "Head Strength Coach",
          specialty: "Fuerza, técnica y progresión",
          bio: "Corrige, pauta y eleva el nivel del club sin perder cercanía con quien empieza.",
          image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=1200&q=80",
          chips: ["CSCS", "8 años de experiencia", "Líder de fuerza"]
        },
        {
          name: "Noah Ramires",
          role: "Performance Coach",
          specialty: "Conditioning y sesiones híbridas",
          bio: "Especialista en sesiones intensas que mejoran capacidad física sin caer en el caos.",
          image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1200&q=80",
          chips: ["HYROX prep", "12 clases/semana", "Coach de rendimiento"]
        },
        {
          name: "Lina Sato",
          role: "Recovery Specialist",
          specialty: "Movilidad, respiración y recuperación",
          bio: "Convierte la recuperación en una parte visible y deseable del producto del club.",
          image: "https://images.unsplash.com/photo-1518611012118-fb4ea9c5d7f6?auto=format&fit=crop&w=1200&q=80",
          chips: ["Breathwork", "Reset room", "Movilidad aplicada"]
        }
      ]
    },
    results: {
      eyebrow: "Resultados",
      title: "La transformación se cuenta mejor cuando se aterriza en hábitos y cambios visibles.",
      description:
        "Historias concretas, con punto de partida, evolución y nuevo ritmo de vida. Eso reduce objeciones y sube la intención de prueba.",
      stories: [
        {
          name: "Lucía, 34",
          duration: "12 semanas",
          headline: "Pasó de entrenar a rachas a mantener cuatro sesiones semanales.",
          beforeLabel: "Antes",
          before: "Falta de energía, cero constancia y sensación de empezar desde cero cada mes.",
          afterLabel: "Después",
          after: "Más fuerza, mejor postura y una rutina estable que ya no depende de motivación puntual.",
          result: "Menos fatiga diaria, más adherencia y una pérdida de 6,2 kg."
        },
        {
          name: "Carlos, 41",
          duration: "16 semanas",
          headline: "Recuperó masa muscular y volvió a entrenar sin dolor lumbar constante.",
          beforeLabel: "Antes",
          before: "Sedentarismo, estrés y entrenamientos mal encajados con el trabajo.",
          afterLabel: "Después",
          after: "Tres sesiones fuertes, una sesión recovery y energía más estable toda la semana.",
          result: "+18% en sus marcas básicas y más regularidad en el sueño."
        }
      ]
    },
    testimonials: {
      eyebrow: "Testimonios",
      title: "Prueba social creíble para quien compara varios gimnasios antes de decidir.",
      description:
        "Los testimonios refuerzan coaching, ambiente, limpieza del espacio y claridad del proceso de alta.",
      items: [
        {
          quote: "Entré por la prueba y me quedé porque todo estaba muy bien pensado: horarios, seguimiento y ambiente.",
          author: "Elena M.",
          role: "Socia Rendimiento",
          highlight: "9 meses en el club"
        },
        {
          quote: "No parece un gimnasio genérico. Se nota que hay criterio en el entrenamiento y en cómo te acompañan.",
          author: "David R.",
          role: "Plan Elite",
          highlight: "Cambio corporal visible"
        },
        {
          quote: "La zona recovery y la evaluación inicial me dieron justo la confianza que necesitaba para volver a entrenar.",
          author: "Paula T.",
          role: "Socia Base",
          highlight: "Volvió tras 2 años parada"
        }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "Respuestas claras para quitar fricción antes del alta.",
      description:
        "Una buena FAQ evita dudas repetidas, refuerza la propuesta y mejora conversión sin recargar el formulario.",
      items: [
        {
          question: "¿La prueba incluye entrenador?",
          answer:
            "Sí. La primera visita incluye una acogida guiada, revisión rápida de objetivo y recomendación de plan o clase."
        },
        {
          question: "¿Hay permanencia obligatoria?",
          answer:
            "No trabajamos con permanencia anual obligatoria en este demo. La oferta se apoya en valor percibido y experiencia, no en bloqueo contractual."
        },
        {
          question: "¿Puedo combinar clases y open gym?",
          answer:
            "Sí. Los planes principales mezclan sesiones guiadas y acceso libre para que el entrenamiento encaje mejor con tu semana."
        },
        {
          question: "¿También ofrecéis entrenamiento personal?",
          answer:
            "Sí. Hay sesiones 1:1 para técnica, recomposición corporal, vuelta al entrenamiento o preparación más específica."
        }
      ]
    },
    trial: {
      eyebrow: "Prueba y contacto",
      title: "Convierte la intención en una visita real.",
      description:
        "El formulario está planteado como una solicitud de prueba o recomendación de plan: breve, claro y con siguiente paso explícito.",
      formIntroEyebrow: "Solicita tu prueba",
      formIntroText:
        "Cuéntanos tu objetivo, tu franja horaria y si prefieres prueba, alta o sesión con coach. Te responderemos con la opción más útil.",
      messageLabel: "Objetivo y disponibilidad",
      messagePlaceholder: "Quiero una prueba esta semana, suelo poder por la tarde y me interesa fuerza o pérdida de grasa.",
      expectationText:
        "Respuesta por email con propuesta de visita, plan recomendado o siguiente paso según tu caso.",
      submitLabel: "Solicitar prueba",
      successTitle: "Solicitud enviada",
      sideCardTitle: "Qué recibe el usuario tras enviar el formulario",
      sideCardBody:
        "La experiencia post-envío reduce incertidumbre: respuesta rápida, orientación inicial y una visita ya enfocada a conversión.",
      sideCardBullets: ["Recomendación de plan", "Visita guiada", "Llamada si hace falta"]
    },
    location: {
      eyebrow: "Ubicación y contacto",
      title: "Una propuesta local con señales de confianza visibles.",
      description:
        "Dirección, horarios, teléfono y detalles prácticos ayudan a que el usuario sienta que puede pasar de comparar a visitar.",
      addressLabel: "Dirección",
      address: "Calle Santa Engracia 118 · Chamberí · Madrid",
      hoursLabel: "Horario",
      hours: "Lunes a viernes · 06:00 a 22:30 · Sábado · 08:00 a 14:00",
      contactLabel: "Contacto",
      contact: "+34 919 45 28 10 · hola@forgeclub.es",
      details: ["A 3 minutos de metro Iglesia", "Parking concertado", "Vestuario completo y toallas premium"]
    },
    finalCta: {
      eyebrow: "Último empuje",
      title: "Una demo fitness preparada para vender membresía, prueba y confianza local.",
      description:
        "Lista para futuras variantes del vertical fitness: boutique gym, centro de entrenamiento personal, club wellness o estudio híbrido.",
      primaryCta: "Pedir esta demo",
      secondaryCta: "Ver otra vez la prueba"
    }
  },
  en: {
    seo: {
      title: "Boutique gym website | Premium fitness demo in Madrid",
      description:
        "Bilingual gym demo with memberships, class discovery, coach trust signals, local conversion, and a clear trial request flow for /en and /es."
    },
    nav: [
      { label: "Memberships", href: "#memberships" },
      { label: "Classes", href: "#classes" },
      { label: "Schedule", href: "#schedule" },
      { label: "Coaches", href: "#coaches" },
      { label: "Trial", href: "#trial" }
    ],
    topBar: {
      backLabel: "Back to catalog",
      primaryCta: "Request a Trial"
    },
    hero: {
      eyebrow: "Forge Club · Chamberí, Madrid",
      title: "Train with structure. Stay for the results.",
      description:
        "A premium training club for people who want strength, energy, and consistency without wasting time on random routines. Guided classes, high-touch coaching, and a club experience designed to convert from the first visit.",
      offer: "7-day trial + initial assessment included for new members this month.",
      primaryCta: "Request a Trial",
      secondaryCta: "See Memberships",
      statFootnote: "Open from 6:00am to 10:30pm · partner parking · showers and recovery zone.",
      heroCards: [
        { label: "Active members", value: "2.8k", detail: "Guided routines, open gym access, and real follow-up." },
        { label: "Classes per week", value: "96", detail: "Strength, conditioning, mobility, and express sessions." },
        { label: "Retention", value: "91%", detail: "The experience is built to create lasting habits." }
      ],
      quickFacts: ["Strength", "Body recomposition", "Personal training", "Recovery"]
    },
    trustBar: ["Guided first visit", "Plan recommendation in under 10 min", "Flexible joining with no annual lock-in"],
    memberships: {
      eyebrow: "Memberships",
      title: "Clear plans for people who want progress, not guesswork.",
      description:
        "The offer puts clarity, premium perception, and a direct next step first. Every plan explains what is included, who it suits, and which result it accelerates.",
      guarantee: "No fine print: we recommend the plan based on goals, schedule, and current level.",
      plans: [
        {
          name: "Base",
          badge: "Smart entry point",
          price: 89,
          cadence: "/ month",
          description: "For members who want a strong start, broad access, and a routine that is easy to keep.",
          features: ["Unlimited open gym", "4 guided classes per month", "Initial assessment", "Tracking app access"],
          note: "Ideal for rebuilding consistency.",
          cta: "I want a trial"
        },
        {
          name: "Performance",
          badge: "Recommended plan",
          price: 149,
          cadence: "/ month",
          description: "The club's signature plan: unlimited classes, regular reviews, and full access to the experience.",
          features: ["Unlimited classes", "Open gym access", "Bi-weekly review", "Recovery zone access"],
          featured: true,
          note: "The best balance between coaching, weekly rhythm, and visible progress.",
          cta: "Join now"
        },
        {
          name: "Elite",
          badge: "Premium support",
          price: 229,
          cadence: "/ month",
          description: "For ambitious goals with closer support, priority scheduling, and built-in one-to-one sessions.",
          features: ["Everything in Performance", "2 PT sessions per month", "Direct coach channel", "Nutrition onboarding"],
          note: "Built for professionals with little room to waste time.",
          cta: "Talk to a coach"
        }
      ]
    },
    classes: {
      eyebrow: "Classes & services",
      title: "Class discovery built to turn interest into membership.",
      description:
        "The commercial structure blends guided training, complementary services, and clear reasons to come back throughout the week.",
      items: [
        {
          name: "Strength Lab",
          tag: "Guided strength",
          detail: "Strength blocks with clean technique, weekly progression, and constant feedback from the coach.",
          meta: "55 min · up to 12 people"
        },
        {
          name: "Hybrid Conditioning",
          tag: "High energy",
          detail: "Intense circuits for cardio capacity, power, and calorie burn without losing structure.",
          meta: "45 min · medium-high intensity"
        },
        {
          name: "Mobility Reset",
          tag: "Recovery",
          detail: "Mobility, breathing, and recovery work that helps members stay fresh and keep showing up.",
          meta: "40 min · low fatigue"
        },
        {
          name: "Personal Training",
          tag: "1:1 coaching",
          detail: "Private sessions for technique, body recomposition, or a confident return to training.",
          meta: "50 min · goal-led"
        }
      ]
    },
    schedule: {
      eyebrow: "Schedule",
      title: "Real availability for early mornings, lunch breaks, and evenings.",
      description:
        "The schedule is built to make the decision easier: see time slots, understand intensity, and spot the right class fast.",
      tabLabel: "Featured club days",
      coachPrompt: "Not sure which class fits best? We will guide you based on goals and schedule.",
      contactCta: "Get a recommendation",
      days: [
        {
          value: "monday",
          label: "Monday",
          highlight: "Upper-body strength",
          detail: "Start the week with structure, intent, and a high return rate.",
          sessions: [
            { time: "06:15", name: "Strength Lab", coach: "Maya", focus: "Strength" },
            { time: "14:15", name: "Express Burn", coach: "Noah", focus: "Metabolic" },
            { time: "19:30", name: "Hybrid Conditioning", coach: "Zara", focus: "Cardio + strength" }
          ]
        },
        {
          value: "wednesday",
          label: "Wednesday",
          highlight: "Lower body + core",
          detail: "Technical sessions with a strong balance between output and recovery.",
          sessions: [
            { time: "07:00", name: "Lower Body Club", coach: "Maya", focus: "Lower body" },
            { time: "13:30", name: "Core Express", coach: "Lina", focus: "Core" },
            { time: "20:00", name: "Mobility Reset", coach: "Lina", focus: "Recovery" }
          ]
        },
        {
          value: "friday",
          label: "Friday",
          highlight: "Power + community",
          detail: "A strong finish to the week with demanding sessions and real club energy.",
          sessions: [
            { time: "06:30", name: "Power Sprint", coach: "Noah", focus: "Power" },
            { time: "18:30", name: "Team WOD", coach: "Zara", focus: "Community" },
            { time: "20:15", name: "Stretch & Reset", coach: "Lina", focus: "Recovery" }
          ]
        }
      ]
    },
    coaches: {
      eyebrow: "Team",
      title: "Visible, credible coaches who make progress feel sustainable.",
      description:
        "Trust does not come from vague promises. It comes from showing the team well, making their expertise clear, and explaining how they support members.",
      items: [
        {
          name: "Maya Brooks",
          role: "Head Strength Coach",
          specialty: "Strength, technique, and progression",
          bio: "Raises standards across the club while staying approachable for people who are just getting started.",
          image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=1200&q=80",
          chips: ["CSCS", "8 years of experience", "Strength lead"]
        },
        {
          name: "Noah Ramires",
          role: "Performance Coach",
          specialty: "Conditioning and hybrid sessions",
          bio: "Builds intense sessions that improve fitness capacity without slipping into chaos.",
          image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1200&q=80",
          chips: ["HYROX prep", "12 classes/week", "Performance coach"]
        },
        {
          name: "Lina Sato",
          role: "Recovery Specialist",
          specialty: "Mobility, breathing, and recovery",
          bio: "Turns recovery into a visible and desirable part of the club product.",
          image: "https://images.unsplash.com/photo-1518611012118-fb4ea9c5d7f6?auto=format&fit=crop&w=1200&q=80",
          chips: ["Breathwork", "Reset room", "Applied mobility"]
        }
      ]
    },
    results: {
      eyebrow: "Results",
      title: "Transformation lands better when it is framed as routine, habit, and visible change.",
      description:
        "Specific stories with a starting point, a clear evolution, and a better weekly baseline. That reduces objections and increases trial intent.",
      stories: [
        {
          name: "Lucía, 34",
          duration: "12 weeks",
          headline: "She moved from stop-start training to four sessions a week.",
          beforeLabel: "Before",
          before: "Low energy, no consistency, and the feeling of restarting from zero every month.",
          afterLabel: "After",
          after: "More strength, better posture, and a routine that no longer depends on short-lived motivation.",
          result: "Less daily fatigue, better adherence, and 6.2 kg down."
        },
        {
          name: "Carlos, 41",
          duration: "16 weeks",
          headline: "He rebuilt muscle and returned to training without constant lower-back pain.",
          beforeLabel: "Before",
          before: "Sedentary weeks, high stress, and training that never fit around work.",
          afterLabel: "After",
          after: "Three strong sessions, one recovery session, and more stable energy throughout the week.",
          result: "+18% on key lifts and a more consistent sleep pattern."
        }
      ]
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "Social proof for people comparing several gyms before they commit.",
      description:
        "Testimonials reinforce coaching quality, atmosphere, cleanliness, and the clarity of the joining process.",
      items: [
        {
          quote: "I came in through the trial and stayed because everything felt properly thought through: schedule, follow-up, and atmosphere.",
          author: "Elena M.",
          role: "Performance member",
          highlight: "9 months in the club"
        },
        {
          quote: "It does not feel like a generic gym. You can tell there is real intent in the coaching and in how they support you.",
          author: "David R.",
          role: "Elite plan",
          highlight: "Visible body transformation"
        },
        {
          quote: "The recovery zone and the initial assessment gave me exactly the confidence I needed to start training again.",
          author: "Paula T.",
          role: "Base member",
          highlight: "Returned after 2 years away"
        }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "Clear answers that remove friction before someone joins.",
      description:
        "A strong FAQ prevents repeat objections, reinforces the offer, and improves conversion without bloating the form.",
      items: [
        {
          question: "Does the trial include a coach?",
          answer:
            "Yes. The first visit includes a guided welcome, a quick goal review, and a recommendation for the right plan or class."
        },
        {
          question: "Is there a mandatory long-term contract?",
          answer:
            "Not in this demo. The offer is built around value perception and club experience, not contractual lock-in."
        },
        {
          question: "Can I combine classes and open gym access?",
          answer:
            "Yes. The main plans blend guided sessions and open access so training fits more naturally around the week."
        },
        {
          question: "Do you also offer personal training?",
          answer:
            "Yes. One-to-one sessions are available for technique work, body recomposition, a confident return to training, or more specific targets."
        }
      ]
    },
    trial: {
      eyebrow: "Trial & contact",
      title: "Turn intent into a real club visit.",
      description:
        "The form is framed as a trial or plan recommendation request: short, clear, and explicit about the next step.",
      formIntroEyebrow: "Request your trial",
      formIntroText:
        "Tell us your goal, preferred time window, and whether you want a trial, membership, or coach session. We will reply with the most useful next step.",
      messageLabel: "Goal & availability",
      messagePlaceholder: "I want a trial this week, evenings work best, and I am interested in strength or fat loss.",
      expectationText:
        "We will reply by email with a suggested visit, the recommended plan, or the right next step for your case.",
      submitLabel: "Request a Trial",
      successTitle: "Request sent",
      sideCardTitle: "What the user gets after submitting",
      sideCardBody:
        "The post-submit experience reduces uncertainty: fast response, early guidance, and a visit already shaped for conversion.",
      sideCardBullets: ["Plan recommendation", "Guided visit", "Call if needed"]
    },
    location: {
      eyebrow: "Location & contact",
      title: "A local offer with visible trust signals.",
      description:
        "Address, opening hours, phone, and practical details make it easier for visitors to move from comparing to actually showing up.",
      addressLabel: "Address",
      address: "118 Santa Engracia Street · Chamberí · Madrid",
      hoursLabel: "Hours",
      hours: "Monday to Friday · 6:00am to 10:30pm · Saturday · 8:00am to 2:00pm",
      contactLabel: "Contact",
      contact: "+34 919 45 28 10 · hello@forgeclub.es",
      details: ["3 minutes from Iglesia metro", "Partner parking", "Full changing room and premium towels"]
    },
    finalCta: {
      eyebrow: "Final push",
      title: "A fitness demo built to sell membership, trials, and local trust.",
      description:
        "Ready for future fitness variants: boutique gym, personal training studio, wellness club, or hybrid performance concept.",
      primaryCta: "Request this demo",
      secondaryCta: "Jump back to the trial"
    }
  }
} satisfies Record<Locale, FitnessDemoContent>;

export function getGymFitnessDemoContent(locale: Locale) {
  return pickLocalized(locale, contentByLocale);
}

export function getGymFitnessDemoSeo(locale: Locale) {
  return getGymFitnessDemoContent(locale).seo;
}
