import type { DemoPageRecord } from "@/lib/demo/types";

type CatalogDbFallbackDemo = {
  modelSlug: string;
  updatedAt: Date;
  page: DemoPageRecord & {
    title: string;
    model: {
      name: string;
      category: {
        slug: string;
        name: string;
      };
    };
  };
};

const UPDATED_AT = new Date("2026-04-02T00:00:00.000Z");

const catalogDbFallbackDemos = [
  {
    modelSlug: "aura-clinic",
    updatedAt: UPDATED_AT,
    page: {
      title: "Demo Aura Clinic",
      slug: "aura-clinic-demo",
      businessName: "Aura Clinic",
      sector: "clinica estetica",
      styleVariant: "soft luxury beauty",
      layoutArchetype: "professional-trust",
      interactionProfile: "guided",
      ctaMode: "appointment",
      navigationMode: "sticky-contact",
      tagline: "Tratamientos esteticos premium con confianza medica y una lectura mucho mas limpia.",
      intro: "Demo para clinica estetica con posicionamiento aspiracional, recorrido de tratamientos y reserva visible.",
      heroImage:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
      theme: "soft-clinic",
      sections: [
        {
          type: "trust-bar",
          items: ["Valoracion inicial", "Equipo medico", "Protocolos claros", "Respuesta en 24h"]
        },
        {
          type: "doctor-profiles",
          title: "Direccion medica y seguimiento",
          profiles: [
            {
              name: "Dra. Laura Vega",
              role: "Medicina estetica",
              blurb: "Explica cada tratamiento con un tono calmado, preciso y sin promesas vacias."
            },
            {
              name: "Dra. Irene Solis",
              role: "Dermatologia estetica",
              blurb: "Combina criterio medico, naturalidad y un seguimiento pensado para resultados sostenibles."
            }
          ]
        },
        {
          type: "service-columns",
          title: "Tratamientos con lectura premium",
          items: [
            {
              name: "Facial avanzado",
              body: "Evaluacion de piel, plan por fases y narrativa mas elegante para tickets medios y altos."
            },
            {
              name: "Corporal",
              body: "Tratamientos con foco en confianza, proceso y expectativas realistas desde el primer scroll."
            },
            {
              name: "Inductores y armonizacion",
              body: "Presentacion serena, medica y sin ruido comercial agresivo para captar mejor la primera cita."
            }
          ]
        },
        {
          type: "before-after",
          title: "Cambio visible sin estetica de plantilla",
          items: [
            {
              before: "Mensaje generico y poca diferenciacion.",
              after: "Promesa mas clara con tono premium y mejor percepcion clinica.",
              caption: "Posicionamiento"
            },
            {
              before: "Tratamientos listados sin contexto.",
              after: "Bloques explicados con confianza, proceso y siguiente paso visible.",
              caption: "Oferta"
            },
            {
              before: "CTA perdida entre demasiada informacion.",
              after: "Reserva y valoracion integradas en el recorrido principal.",
              caption: "Conversion"
            }
          ]
        },
        {
          type: "booking-panel",
          title: "Reserva orientada a tratamiento real",
          body: "La demo prioriza confianza medica, tratamientos bien explicados y un CTA de valoracion que no rompe la percepcion premium.",
          bullets: ["Valoracion inicial", "Tratamiento recomendado", "Seguimiento posterior"]
        }
      ],
      primaryCta: "Reservar valoracion",
      secondaryCta: "Ver tratamientos",
      model: {
        name: "Aura Clinic",
        category: {
          slug: "clinicas-esteticas",
          name: "Clinicas esteticas"
        }
      }
    }
  },
  {
    modelSlug: "core-athletica",
    updatedAt: UPDATED_AT,
    page: {
      title: "Demo Core Athletica",
      slug: "core-athletica-demo",
      businessName: "Core Athletica",
      sector: "gimnasio boutique",
      styleVariant: "performance editorial",
      layoutArchetype: "premium-service",
      interactionProfile: "immersive",
      ctaMode: "trial",
      navigationMode: "minimal-back",
      tagline: "Membresias, coaches y cultura de club en una demo pensada para vender disciplina y comunidad.",
      intro: "Demo de gimnasio boutique con hero de alto impacto, programas visibles y recorrido mas claro hacia prueba o membresia.",
      heroImage:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",
      theme: "dark-luxe",
      sections: [
        {
          type: "metrics-band",
          items: ["Prueba inicial visible", "Programas por nivel", "Coaches con criterio", "Membresia premium"]
        },
        {
          type: "service-columns",
          title: "Una web fitness que vende pertenencia",
          items: [
            {
              name: "Programas claros",
              body: "La oferta se separa por objetivo, intensidad y nivel para que la decision llegue antes."
            },
            {
              name: "Coaches y metodo",
              body: "El equipo no aparece como relleno: sostiene autoridad, cultura y adherencia al club."
            },
            {
              name: "Trial con contexto",
              body: "La prueba no se presenta como un descuento sino como la entrada natural al sistema."
            }
          ]
        },
        {
          type: "gallery-masonry",
          title: "Energia de club y atmosfera de marca",
          images: [
            {
              src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
              caption: "Entrenamiento de alto ritmo con direccion visual mas actual."
            },
            {
              src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
              caption: "Rutinas guiadas, material premium y cultura de equipo."
            },
            {
              src: "https://images.unsplash.com/photo-1517837016564-bfc5d5f2f2b0?auto=format&fit=crop&w=1200&q=80",
              caption: "Escena de club pensada para vender disciplina, constancia y resultados."
            }
          ]
        },
        {
          type: "sticky-process",
          title: "Recorrido pensado para convertir mejor",
          steps: [
            {
              title: "Impacto inicial",
              body: "Hero fuerte, posicionamiento claro y una primera accion visible sin ruido."
            },
            {
              title: "Lectura de oferta",
              body: "Programas, beneficios y coaches aparecen con mas orden y menos friccion."
            },
            {
              title: "Paso a prueba",
              body: "La demo lleva a reserva de trial o llamada sin perder tono de marca."
            }
          ]
        },
        {
          type: "booking-panel",
          title: "Entrada natural a la membresia",
          body: "La pagina esta pensada para mover al visitante desde curiosidad hasta prueba inicial con una narrativa de rendimiento y comunidad.",
          bullets: ["Trial inicial", "Planes por objetivo", "Seguimiento y coaches"]
        }
      ],
      primaryCta: "Reservar prueba",
      secondaryCta: "Ver programas",
      model: {
        name: "Core Athletica",
        category: {
          slug: "gimnasios-fitness",
          name: "Gimnasios y fitness"
        }
      }
    }
  }
] satisfies CatalogDbFallbackDemo[];

const fallbackDemoByModelSlug = new Map(catalogDbFallbackDemos.map((demo) => [demo.modelSlug, demo] as const));
const fallbackDemoBySlug = new Map(catalogDbFallbackDemos.map((demo) => [demo.page.slug, demo] as const));

export function getCatalogDbFallbackDemoByModelSlug(modelSlug: string) {
  return fallbackDemoByModelSlug.get(modelSlug) ?? null;
}

export function getCatalogDbFallbackDemoBySlug(slug: string) {
  return fallbackDemoBySlug.get(slug) ?? null;
}

export function getCatalogDbFallbackDemoEntries() {
  return catalogDbFallbackDemos.map((demo) => ({
    slug: demo.page.slug,
    updatedAt: demo.updatedAt,
    sector: demo.page.sector,
    model: {
      category: {
        slug: demo.page.model.category.slug
      }
    }
  }));
}
