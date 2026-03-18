import type { DemoBlock, DemoPageRecord } from "@/lib/demo/types";
import { agenticAiWaitlistDemo } from "@/lib/demo/agentic-ai-waitlist-demo";
import { premiumCaptureLandingDemo } from "@/lib/demo/premium-capture-landing-demo";
import { premiumCorporateDemo } from "@/lib/demo/premium-corporate-demo";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";

export type ServiceTypeDemoPage = DemoPageRecord & {
  title: string;
  serviceSlug: string;
  updatedAt: Date;
  backHref: string;
  backLabel: string;
};

const UPDATED_AT = new Date("2026-03-11T00:00:00.000Z");

function buildServiceDemoPage(
  serviceSlug: string,
  title: string,
  demo: Omit<ServiceTypeDemoPage, "title" | "serviceSlug" | "slug" | "updatedAt" | "backHref" | "backLabel" | "model">
) {
  return {
    title,
    serviceSlug,
    slug: serviceSlug,
    updatedAt: UPDATED_AT,
    backHref: "/catalogo",
    backLabel: "Volver al catálogo",
    model: {
      name: title,
      category: null
    },
    ...demo
  } satisfies ServiceTypeDemoPage;
}

export const serviceTypeDemos = [
  buildServiceDemoPage("web-corporativa-premium", "Web corporativa premium", {
    businessName: premiumCorporateDemo.pageMeta.businessName,
    sector: "Consultoria estrategica boutique",
    styleVariant: premiumCorporateDemo.pageMeta.styleVariant,
    layoutArchetype: "premium-service",
    interactionProfile: "immersive",
    ctaMode: "consultation",
    navigationMode: "sticky-contact",
    tagline: premiumCorporateDemo.pageMeta.tagline,
    intro: premiumCorporateDemo.pageMeta.intro,
    heroImage: premiumCorporateDemo.pageMeta.heroImage,
    theme: "executive-dark",
    primaryCta: premiumCorporateDemo.pageMeta.primaryCta,
    secondaryCta: premiumCorporateDemo.pageMeta.secondaryCta,
    sections: [
      {
        type: "metrics-band",
        items: ["Credibilidad ejecutiva inmediata", "Servicios claros para decision makers", "CTA premium con tono mas privado"]
      },
      {
        type: "service-columns",
        title: "Direccion corporativa con tono de firma boutique",
        items: [
          {
            name: "Hero con postura",
            body: "El primer bloque abre con una tesis fuerte, composicion editorial y un CTA elegante en lugar de un titular corporativo generico."
          },
          {
            name: "Oferta bien recortada",
            body: "Los servicios aparecen como lineas de advisory con lenguaje claro, no como un listado excesivo que debilita percepcion."
          },
          {
            name: "Prueba y metodo",
            body: "Casos, metodo y testimonios se ordenan para sostener confianza sin saturar la pagina con ruido comercial."
          }
        ]
      },
      {
        type: "gallery-masonry",
        title: "Atmosfera de boardroom, criterio y presencia",
        images: [
          {
            src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
            caption: "Direccion de arte sobria para transmitir seniority y precision."
          },
          {
            src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
            caption: "Detalle editorial para informes, decks y credenciales premium."
          },
          {
            src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
            caption: "Escena ejecutiva para reforzar trato directo y lectura de firma."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Un corporate premium necesita secuencia clara",
        steps: [
          {
            title: "Posicionamiento de firma",
            body: "Ordenamos propuesta, tono y especialidades para que la web hable como una firma madura y no como un folleto generico."
          },
          {
            title: "Arquitectura comercial",
            body: "Se priorizan experiencia, expertise, credenciales y contacto en ese orden para reducir friccion y elevar confianza."
          },
          {
            title: "Produccion visual",
            body: "La direccion de arte usa fotografia sobria, textura, ritmo y tipografia con mas precision que espectacularidad vacia."
          },
          {
            title: "Lanzamiento y medicion",
            body: "La salida deja llamadas, documentos y formularios listos para captar consultas de mejor calidad."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "CTA principal pensado para negocio de ticket alto",
        body: "La accion principal no es \"escribenos\". Es una solicitud cualificada con contexto del proyecto, horizonte temporal y responsables implicados.",
        bullets: ["Formulario de propuesta premium", "Agenda para reunion ejecutiva", "Soporte para credenciales y PDF"]
      },
      {
        type: "cta-floating",
        title: "Encaja si vendes reputacion y claridad",
        body: "Este demo funciona bien para estudios, firmas o empresas que necesitan una presencia mas seria y una lectura comercial mas limpia.",
        cta: "Quiero una web corporativa asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("landing-page-captacion", "Landing page de captacion", {
    businessName: premiumCaptureLandingDemo.pageMeta.businessName,
    sector: "Oferta premium para captacion",
    styleVariant: premiumCaptureLandingDemo.pageMeta.styleVariant,
    layoutArchetype: "premium-service",
    interactionProfile: "fast",
    ctaMode: "booking",
    navigationMode: "floating-cta",
    tagline: premiumCaptureLandingDemo.pageMeta.tagline,
    intro: premiumCaptureLandingDemo.pageMeta.intro,
    heroImage: premiumCaptureLandingDemo.pageMeta.heroImage,
    theme: "industrial-clean",
    primaryCta: premiumCaptureLandingDemo.pageMeta.primaryCta,
    secondaryCta: premiumCaptureLandingDemo.pageMeta.secondaryCta,
    sections: [
      {
        type: "metrics-band",
        items: ["Hero comprimido para convertir rapido", "Prueba y CTA visibles antes del scroll medio", "Ritmo de landing mas dinamico y mas actual"]
      },
      {
        type: "trust-bar",
        items: [
          "Promesa clara en el primer bloque",
          "Offer stack sin ruido lateral",
          "FAQ para objeciones de booking",
          "CTA repetida en desktop y mobile"
        ]
      },
      {
        type: "service-columns",
        title: "Una landing premium gana por enfoque, no por cantidad",
        items: [
          {
            name: "Mensaje recortado",
            body: "La promesa y el beneficio aparecen antes de que el usuario tenga tiempo de perder el hilo."
          },
          {
            name: "Prueba temprana",
            body: "Metricas, testimonios y trust blocks sostienen la accion antes de que llegue el cansancio de lectura."
          },
          {
            name: "CTA con momentum",
            body: "La accion principal se repite con mejor visibilidad y menos friccion en cada breakpoint."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Como se construye una landing que convierte mejor",
        steps: [
          {
            title: "Recorte de mensaje",
            body: "Se elimina todo lo que no apoye la oferta principal para que el visitante entienda rapido si encaja."
          },
          {
            title: "Secuencia de persuasion",
            body: "Beneficios, mecanismo, prueba y objeciones se ordenan para sostener el clic sin parecer un infoproducto agresivo."
          },
          {
            title: "CTA y analitica",
            body: "La pagina sale con eventos basicos, puntos de conversion y una estructura lista para iterar por campaña."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "Ideal para campañas, lanzamientos o validacion",
        body: "La demo incluye hero, prueba social, bloques de valor, FAQ comercial y CTA permanentes para reservar o solicitar evaluacion.",
        bullets: ["Calendario o formulario corto", "Secciones pensadas para ads", "Iteracion sencilla por campaña"]
      },
      {
        type: "cta-floating",
        title: "Cuando una sola oferta debe ganar",
        body: "Este enfoque funciona cuando lo importante es llevar al usuario a una accion concreta sin enviarle por diez paginas secundarias.",
        cta: "Quiero una landing de este nivel"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("agentic-ai-waitlist", "Agentic AI waitlist", {
    businessName: agenticAiWaitlistDemo.pageMeta.businessName,
    sector: agenticAiWaitlistDemo.pageMeta.sector,
    styleVariant: agenticAiWaitlistDemo.pageMeta.styleVariant,
    layoutArchetype: "premium-service",
    interactionProfile: "immersive",
    ctaMode: "waitlist",
    navigationMode: "floating-cta",
    tagline: agenticAiWaitlistDemo.pageMeta.tagline,
    intro: agenticAiWaitlistDemo.pageMeta.intro,
    heroImage: agenticAiWaitlistDemo.pageMeta.heroImage,
    theme: "neo-futurist",
    primaryCta: agenticAiWaitlistDemo.pageMeta.primaryCta,
    secondaryCta: agenticAiWaitlistDemo.pageMeta.secondaryCta,
    sections: [
      {
        type: "metrics-band",
        items: ["Hero de product reveal con waitlist visible", "Narrativa agentic AI con tono comercial serio", "Dirección visual glitch pensada para early access"]
      },
      {
        type: "trust-bar",
        items: [
          "Waitlist integrada desde el hero",
          "Sistema visual cyber con overlays y scanlines",
          "Proof, workflow y capabilities orientados a negocio",
          "Responsive de alto impacto para desktop y mobile"
        ]
      },
      {
        type: "service-columns",
        title: "Que resuelve esta landing de startup Agentic AI",
        items: [
          {
            name: "Claim potente",
            body: "La cabecera presenta una tesis de producto ambiciosa y creíble en lugar de promesas genéricas de IA."
          },
          {
            name: "Narrativa de producto",
            body: "Capabilities, sistema y prueba social se ordenan como un lanzamiento real de early access orientado a captación."
          },
          {
            name: "Conversión visible",
            body: "El waitlist aparece en hero y cierre con el mismo nivel de intención visual que el resto de la pieza."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Como se construye una landing de agentic AI que se siente actual",
        steps: [
          {
            title: "Dirección visual",
            body: "Se define un lenguaje glitch, cyber y premium con suficiente disciplina para no perder legibilidad."
          },
          {
            title: "Storytelling de producto",
            body: "La landing pasa de claim a mechanism, de mechanism a proof, y de proof a waitlist sin tramos blandos."
          },
          {
            title: "Cierre comercial",
            body: "El early access se presenta como acceso a un rollout serio, no como un simple formulario decorativo."
          }
        ]
      },
      {
        type: "cta-floating",
        title: "Pensada para startups AI con ambición visible",
        body: "Encaja para productos agentic, automation layers y software de próxima generación que necesitan una landing memorable y comercial.",
        cta: "Quiero una landing Agentic AI asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("portfolio-visual", "Portfolio visual", {
    businessName: "Noir Atelier",
    sector: "Direccion creativa e interior styling",
    styleVariant: "Editorial visual showcase",
    layoutArchetype: "visual-showcase",
    interactionProfile: "immersive",
    ctaMode: "consultation",
    navigationMode: "minimal-back",
    tagline: "Un portfolio visual vende mejor cuando imagen, texto y seleccion de casos respiran con criterio.",
    intro:
      "Este demo esta construido para un estudio creativo que necesita proyectar gusto, proceso y madurez comercial sin perder la capa sensorial que hace memorable su trabajo.",
    heroImage:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=80",
    theme: "editorial-light",
    primaryCta: "Solicitar dossier y reunion",
    secondaryCta: "Explorar proyectos",
    sections: [
      {
        type: "gallery-masonry",
        title: "Casos y atmosfera antes que bloques corporativos",
        images: [
          {
            src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
            caption: "Proyecto residencial con foco en luz, textura y composicion."
          },
          {
            src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
            caption: "Direccion editorial de materialidad y ritmo espacial."
          },
          {
            src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
            caption: "Fotografia de detalle para elevar percepcion y memorabilidad."
          }
        ]
      },
      {
        type: "service-columns",
        title: "Que hace premium a un portfolio bien resuelto",
        items: [
          {
            name: "Seleccion fuerte",
            body: "No se muestra todo. Se curan casos, secuencias y textos para que cada proyecto sume posicionamiento."
          },
          {
            name: "Lectura comercial",
            body: "Ademas de imagen, el visitante entiende servicios, tipo de cliente y como iniciar un proyecto sin perder tono."
          },
          {
            name: "Narrativa pausada",
            body: "Espacio, ritmo y tipografia sostienen una experiencia mas editorial y menos de tarjeta estandar."
          }
        ]
      },
      {
        type: "before-after",
        title: "De portfolio disperso a presencia con criterio",
        items: [
          {
            before: "Galerias sueltas sin contexto ni prioridad.",
            after: "Casos editados con apertura, detalle, resultado y CTA de briefing.",
            caption: "Cada proyecto refuerza posicionamiento."
          },
          {
            before: "Biografia generica y servicios poco claros.",
            after: "Manifiesto, enfoque y oferta estructurada con una voz mas madura.",
            caption: "La autoridad sube sin sonar rigida."
          },
          {
            before: "Contacto escondido o frio.",
            after: "CTA premium con brief inicial y reuniones mas filtradas.",
            caption: "Menos consultas vacias, mas encaje."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Portfolio visual con columna comercial",
        steps: [
          {
            title: "Curaduria",
            body: "Elegimos solo los trabajos que sostienen el posicionamiento deseado y ordenamos la historia visual."
          },
          {
            title: "Secuencia editorial",
            body: "El recorrido mezcla hero, proyectos, proceso, servicios y contacto para que el portfolio no dependa solo de fotografias bonitas."
          },
          {
            title: "Contacto premium",
            body: "Se incorpora un CTA sobrio y filtrado para briefings, reuniones o descarga de dossier."
          }
        ]
      },
      {
        type: "cta-floating",
        title: "Ideal para creativos, interioristas o estudios visuales",
        body: "Si tu trabajo depende de percepcion, imagen y confianza, este tipo de demo te permite vender mejor sin perder personalidad.",
        cta: "Quiero un portfolio asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("ecommerce-visual", "E-commerce visual", {
    businessName: "Velore Studio",
    sector: "Marca de skincare premium",
    styleVariant: "Editorial commerce",
    layoutArchetype: "premium-service",
    interactionProfile: "immersive",
    ctaMode: "shop",
    navigationMode: "sticky-contact",
    tagline: "Un e-commerce visual necesita vender producto, marca y atmosfera a la vez.",
    intro:
      "La demo propone una marca de cuidado premium donde la compra convive con storytelling, packshots limpios, beneficios claros y una capa editorial que aumenta valor percibido.",
    heroImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    theme: "property-luxe",
    primaryCta: "Explorar coleccion hero",
    secondaryCta: "Solicitar propuesta e-commerce",
    sections: [
      {
        type: "gallery-masonry",
        title: "Producto protagonista con contexto de marca",
        images: [
          {
            src: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80",
            caption: "Packshot hero con sensacion tactil y direccion de arte limpia."
          },
          {
            src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
            caption: "Escena lifestyle para sostener deseo y ritual de producto."
          },
          {
            src: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=1200&q=80",
            caption: "Detalle de packaging y acabados para vender valor percibido."
          }
        ]
      },
      {
        type: "metrics-band",
        items: ["Storytelling de coleccion", "CTA de compra sin romper la estetica", "Bloques listos para campañas y lanzamientos"]
      },
      {
        type: "service-columns",
        title: "Que resuelve este tipo de e-commerce",
        items: [
          {
            name: "Categoria y producto",
            body: "La arquitectura deja espacio para venta directa sin sacrificar identidad, beneficios o diferencias entre gamas."
          },
          {
            name: "Imagen mas madura",
            body: "La tienda se siente mas cerca de una marca cuidada que de un catalogo estandar con plantilla reconocible."
          },
          {
            name: "Embudo mas claro",
            body: "Cada seccion sostiene compra, captacion y repeticion de visita con menos friccion visual."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Del concepto de marca a la venta",
        steps: [
          {
            title: "Direccion editorial",
            body: "Definimos tono, escenas y jerarquia para que producto y marca hablen el mismo lenguaje."
          },
          {
            title: "Arquitectura de compra",
            body: "Colecciones, producto, bundles y captacion se organizan para que la navegacion no rompa conversion."
          },
          {
            title: "Produccion evolutiva",
            body: "La base queda preparada para lanzamientos, campañas y nuevas piezas sin rehacer la tienda."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "Pensado para marcas con producto cuidado",
        body: "La demo cubre home, storytelling, highlights de producto, categorias, captacion y CTA de compra con una lectura mas premium.",
        bullets: ["Colecciones y bundles", "Landing de campaña", "Base para evoluciones futuras"]
      },
      {
        type: "cta-floating",
        title: "Una tienda mejor presentada vende distinto",
        body: "Cuando la marca compite por percepcion ademas de precio, el e-commerce necesita una direccion visual mas seria.",
        cta: "Quiero una tienda visual asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("web-para-eventos", "Web para eventos", {
    businessName: "Maison Orbital Summit",
    sector: "Summit privado y experiencias de marca",
    styleVariant: "Event launch editorial",
    layoutArchetype: "editorial-luxury",
    interactionProfile: "immersive",
    ctaMode: "registration",
    navigationMode: "minimal-back",
    tagline: "Una web para eventos debe vender atmosfera, claridad de agenda y registro sin ruido.",
    intro:
      "Este ejemplo presenta un summit premium con narrativa de lanzamiento, programa curado, piezas visuales y puntos de conversion para inscripcion o solicitud de invitacion.",
    heroImage:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80",
    theme: "dark-luxe",
    primaryCta: "Solicitar invitacion",
    secondaryCta: "Ver agenda curada",
    sections: [
      {
        type: "trust-bar",
        items: [
          "Agenda presentada por bloques y no como PDF frio",
          "Ponentes y experiencias integradas en el relato",
          "CTA de registro visible antes del contenido largo",
          "Visuales que hacen deseable asistir"
        ]
      },
      {
        type: "menu-showcase",
        title: "Programa principal",
        items: [
          {
            name: "Opening dinner",
            detail: "Cena privada para invitados clave, networking filtrado y apertura de atmosfera antes del contenido principal."
          },
          {
            name: "Founder sessions",
            detail: "Conversaciones cortas con perfiles seleccionados para aportar criterio, no volumen de speaker list."
          },
          {
            name: "Closing experience",
            detail: "Cierre con activacion final y CTA para inscripcion a la siguiente edicion o experiencias privadas."
          }
        ]
      },
      {
        type: "gallery-masonry",
        title: "Direccion visual de lanzamiento",
        images: [
          {
            src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
            caption: "Escena de evento con foco en energia y luz."
          },
          {
            src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
            caption: "Momentos de networking y atmosfera social."
          },
          {
            src: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
            caption: "Composicion premium para experiencia y detalle."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "Registro, espera o venta segun el caso",
        body: "La estructura puede orientarse a inscripcion directa, solicitud de invitacion o venta de entradas, manteniendo una imagen mas elevada que la media.",
        bullets: ["Agenda en bloques visuales", "Ponentes o anfitriones", "Registro integrado"]
      },
      {
        type: "cta-floating",
        title: "Util para eventos culturales, corporativos o de marca",
        body: "Si necesitas presentar una experiencia antes de que exista fisicamente, esta clase de web ayuda a venderla con mas claridad.",
        cta: "Quiero una demo de eventos asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("web-para-restaurantes", "Web para restaurantes", {
    businessName: "Casa Bruma",
    sector: "Restaurante de producto y vino",
    styleVariant: "Hospitality editorial",
    layoutArchetype: "editorial-luxury",
    interactionProfile: "immersive",
    ctaMode: "reservation",
    navigationMode: "minimal-back",
    tagline: "Una web de restaurante premium debe abrir apetito, ordenar reservas y hacer que la propuesta se recuerde.",
    intro:
      "La demo recrea un restaurante con carta corta, cocina abierta y un tono visual cinematografico. El objetivo es que atmosfera, menu y reserva formen una sola experiencia.",
    heroImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    theme: "dark-luxe",
    primaryCta: "Reservar mesa",
    secondaryCta: "Ver carta degustacion",
    sections: [
      {
        type: "trust-bar",
        items: [
          "Reserva priorizada en mobile",
          "Carta curada sin ruido visual",
          "Atmosfera y producto en el mismo recorrido",
          "CTA para grupos y eventos privados"
        ]
      },
      {
        type: "menu-showcase",
        title: "Selecciones de temporada",
        items: [
          {
            name: "Menu bruma",
            detail: "Secuencia de pases cortos con fuego, acidez y producto local interpretado con tono actual."
          },
          {
            name: "Maridaje de sala",
            detail: "Recorrido de vinos y fermentos pensado para alargar experiencia y ticket medio."
          },
          {
            name: "Mesa privada",
            detail: "Formato para celebraciones o cenas de empresa con propuesta cerrada y trato directo."
          }
        ]
      },
      {
        type: "gallery-masonry",
        title: "Producto, sala y detalle",
        images: [
          {
            src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
            caption: "Plato hero para abrir deseo y tono gastronomico."
          },
          {
            src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
            caption: "Mesa, luz y atmosfera de sala."
          },
          {
            src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
            caption: "Detalle de servicio para elevar experiencia."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "Web preparada para reservas y grupos",
        body: "El recorrido puede integrar widget de reservas, menu actualizado, eventos privados y consultas de grupos con un tono mas coherente con el restaurante.",
        bullets: ["Reserva directa", "Carta editable", "Eventos privados"]
      },
      {
        type: "cta-floating",
        title: "Hospitality con mas nivel visual",
        body: "Encaja cuando el sitio debe parecer una extension del local y no una pagina funcional hecha a toda prisa.",
        cta: "Quiero una web de restaurante asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("web-interiorismo-arquitectura", "Web para interiorismo / arquitectura", {
    businessName: "Lattice Habitat Studio",
    sector: "Interiorismo residencial premium",
    styleVariant: "Project-led visual portfolio",
    layoutArchetype: "visual-showcase",
    interactionProfile: "immersive",
    ctaMode: "briefing",
    navigationMode: "minimal-back",
    tagline: "Una web de interiorismo o arquitectura tiene que hacer justicia a espacio, materialidad y proceso.",
    intro:
      "Este ejemplo se centra en proyectos residenciales de alto valor, con secuencias visuales grandes, texto sobrio, proceso visible y un briefing final pensado para filtrar mejor al cliente.",
    heroImage:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
    theme: "property-luxe",
    primaryCta: "Iniciar briefing de proyecto",
    secondaryCta: "Explorar portfolio residencial",
    sections: [
      {
        type: "gallery-masonry",
        title: "Casos donde el espacio es el argumento",
        images: [
          {
            src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
            caption: "Salon principal con luz y materialidad como eje de marca."
          },
          {
            src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
            caption: "Proyecto cocina-residencia presentado como caso editorial."
          },
          {
            src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
            caption: "Detalle de dormitorio y atmosfera calmada."
          }
        ]
      },
      {
        type: "service-columns",
        title: "Que necesita este tipo de estudio",
        items: [
          {
            name: "Portfolio inmersivo",
            body: "Los proyectos se leen con mas aire, mas fotografia y mejor secuencia para reforzar nivel de estudio."
          },
          {
            name: "Proceso claro",
            body: "El cliente ve metodo, alcance y tipo de encargos sin bajar la percepcion editorial del conjunto."
          },
          {
            name: "Captacion filtrada",
            body: "La llamada a la accion se convierte en briefing de proyecto y no en un simple formulario de contacto."
          }
        ]
      },
      {
        type: "before-after",
        title: "De mostrar fotos a vender criterio",
        items: [
          {
            before: "Galerias planas y poca diferenciacion entre proyectos.",
            after: "Casos con apertura, narrativa, materiales y decision de espacio.",
            caption: "El portfolio gana autoridad."
          },
          {
            before: "Servicios descritos como lista generica.",
            after: "Metodologia, alcance y tipo de cliente explicados con mas precision.",
            caption: "La oferta se entiende mejor."
          },
          {
            before: "Consultas poco filtradas.",
            after: "Briefing premium con contexto de inmueble, plazo y presupuesto.",
            caption: "Mejor calidad de lead."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Secuencia recomendada para estudios visuales",
        steps: [
          {
            title: "Seleccion de proyectos",
            body: "Se priorizan los casos que sostienen el posicionamiento al que quieres aspirar."
          },
          {
            title: "Sistema editorial",
            body: "Tipografia, reticula, imagen y copy se alinean para que el sitio se sienta estudio y no plantilla."
          },
          {
            title: "Briefing y cierre",
            body: "El CTA final prepara la conversacion comercial con mas contexto desde el principio."
          }
        ]
      },
      {
        type: "cta-floating",
        title: "Especialmente fuerte para estudios con buen material visual",
        body: "Si tus proyectos merecen una presentacion mejor y mas selectiva, este enfoque hace subir la percepcion enseguida.",
        cta: "Quiero una web de interiorismo asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("web-marca-personal", "Web para marca personal", {
    businessName: "Elena Varela",
    sector: "Consultora de marca y keynote speaker",
    styleVariant: "Personal brand premium",
    layoutArchetype: "premium-service",
    interactionProfile: "immersive",
    ctaMode: "booking",
    navigationMode: "sticky-contact",
    tagline: "Una web de marca personal debe convertir reputacion, claridad y voz propia en demanda real.",
    intro:
      "La demo plantea una consultora y speaker con una propuesta madura, casos sintetizados, una pagina de servicios clara y CTA permanentes para llamada, brief o peticion de ponencia.",
    heroImage:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80",
    theme: "editorial-light",
    primaryCta: "Reservar llamada estrategica",
    secondaryCta: "Solicitar dossier de ponencias",
    sections: [
      {
        type: "metrics-band",
        items: ["Oferta entendible en el primer scroll", "Autoridad personal sin exceso de ego", "CTA dual para servicios y speaking"]
      },
      {
        type: "service-columns",
        title: "La marca personal necesita mas que una biografia bonita",
        items: [
          {
            name: "Posicionamiento claro",
            body: "La home define para quien es, que problema resuelve y por que esta persona es la adecuada para resolverlo."
          },
          {
            name: "Casos y credenciales",
            body: "Se muestran logros, colaboraciones y resultados sin convertir la web en una pared de logos."
          },
          {
            name: "CTA segun contexto",
            body: "El recorrido dirige a llamada, brief o solicitud de ponencia segun la intencion del visitante."
          }
        ]
      },
      {
        type: "gallery-masonry",
        title: "Escenas de autoridad, escenario y trabajo real",
        images: [
          {
            src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
            caption: "Retrato editorial para presencia principal."
          },
          {
            src: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
            caption: "Escena de speaking o workshop para reforzar autoridad."
          },
          {
            src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
            caption: "Contexto de sesion estrategica y trato directo."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "Pensada para cerrar llamadas y oportunidades",
        body: "La demo incluye hero, sobre mi, oferta, casos, speaking y CTA adaptados a consultoria o servicios expertos con ticket medio-alto.",
        bullets: ["Reserva de llamada", "Dossier descargable", "Servicios y casos"]
      },
      {
        type: "cta-floating",
        title: "Cuando la persona es parte central de la venta",
        body: "Este estilo funciona para consultores, fundadores, perfiles expertos y creativos que necesitan autoridad sin caer en lo generico.",
        cta: "Quiero una marca personal asi"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("rediseno-web-premium", "Rediseño web premium", {
    businessName: "Northbank Capital",
    sector: "Firma financiera boutique",
    styleVariant: "Rebrand and redesign showcase",
    layoutArchetype: "professional-trust",
    interactionProfile: "immersive",
    ctaMode: "consultation",
    navigationMode: "sticky-contact",
    tagline: "El rediseño premium no es un lavado visual: es un reposicionamiento completo de la presencia digital.",
    intro:
      "Esta referencia muestra como una firma con web heredada puede pasar de una plataforma rigida y poco diferenciada a una presencia mucho mas clara, segura y alineada con su valor actual.",
    heroImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
    theme: "executive-dark",
    primaryCta: "Solicitar auditoria web",
    secondaryCta: "Ver antes y despues",
    sections: [
      {
        type: "before-after",
        title: "Que cambia en un rediseño serio",
        items: [
          {
            before: "Home densa, con textos vagos y jerarquia pobre.",
            after: "Apertura con posicionamiento, prueba y CTA claros.",
            caption: "La oferta se entiende mucho antes."
          },
          {
            before: "Arquitectura heredada y navegacion sin criterio.",
            after: "Mapa de contenidos alineado con decision comercial real.",
            caption: "Menos friccion para usuarios y equipo."
          },
          {
            before: "Visual anticuado y sensacion de bajo nivel.",
            after: "Direccion de arte y UI coherentes con el valor actual de la firma.",
            caption: "La percepcion sube desde el primer segundo."
          }
        ]
      },
      {
        type: "metrics-band",
        items: ["Auditoria antes de dibujar", "Migracion sin romper posicionamiento", "Nueva base lista para evolucionar"]
      },
      {
        type: "service-columns",
        title: "Que incluye este tipo de rediseño",
        items: [
          {
            name: "Diagnostico de fondo",
            body: "Revisamos mensajes, rutas, contenidos, diseño y deuda acumulada para decidir que se conserva y que se replantea."
          },
          {
            name: "Nueva arquitectura",
            body: "La informacion se ordena segun ventas, reputacion y usabilidad, no segun la estructura heredada del sitio anterior."
          },
          {
            name: "Salida limpia",
            body: "El resultado no parece una capa nueva sobre lo viejo, sino una plataforma nueva con mas coherencia."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Un rediseño premium se gana antes de Figma",
        steps: [
          {
            title: "Auditoria y criterio",
            body: "Se detecta que parte del problema es visual, que parte es estructural y que parte es mensaje."
          },
          {
            title: "Nueva direccion",
            body: "Se redefine tono, jerarquia y sistema visual para reflejar el nivel actual del negocio."
          },
          {
            title: "Migracion con control",
            body: "Contenido, rutas y activos se trasladan a una base mas ordenada sin romper la continuidad del negocio."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "Ideal para webs que ya no representan al negocio",
        body: "Encaja cuando la empresa ha crecido, ha cambiado de posicionamiento o simplemente arrastra una web que le hace parecer menor.",
        bullets: ["Auditoria visual y comercial", "Nueva arquitectura", "Migracion y puesta en limpio"]
      },
      {
        type: "cta-floating",
        title: "Si tu web actual ya va por detras del negocio",
        body: "El rediseño correcto no es cosmetico. Es una nueva base para vender mejor y evolucionar sin volver a empezar.",
        cta: "Quiero auditar mi web actual"
      }
    ] satisfies DemoBlock[]
  }),
  buildServiceDemoPage("mantenimiento-evolucion-web", "Mantenimiento / evolucion web", {
    businessName: "Aster Club",
    sector: "Private wellness club",
    styleVariant: "Always-on brand platform",
    layoutArchetype: "premium-service",
    interactionProfile: "immersive",
    ctaMode: "support",
    navigationMode: "floating-cta",
    tagline: "La evolucion web se vende mejor cuando se ve una plataforma viva, cuidada y lista para crecer sin friccion.",
    intro:
      "Esta demo representa un negocio que ya tiene una base fuerte y necesita soporte curado: nuevas landings, optimizacion, ajustes continuos y piezas comerciales que salen sin improvisacion.",
    heroImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
    theme: "soft-clinic",
    primaryCta: "Solicitar soporte evolutivo",
    secondaryCta: "Ver roadmap mensual",
    sections: [
      {
        type: "metrics-band",
        items: ["Nuevas paginas sin rehacer la base", "Iteraciones mensuales con criterio", "Soporte visual, UX y tecnico en una sola linea"]
      },
      {
        type: "service-columns",
        title: "Que resuelve una relacion de evolucion web",
        items: [
          {
            name: "Campañas y lanzamientos",
            body: "La plataforma puede abrir nuevas paginas, promos o secciones sin perder consistencia visual ni orden interno."
          },
          {
            name: "Mantenimiento tecnico",
            body: "Se revisan bugs, ajustes, rendimiento y pequeñas mejoras antes de que se conviertan en deuda o friccion comercial."
          },
          {
            name: "Capacidad de iterar",
            body: "El negocio gana un partner que entiende la base ya construida y puede moverla con rapidez y criterio."
          }
        ]
      },
      {
        type: "gallery-masonry",
        title: "Ejemplos de capas que se van sumando",
        images: [
          {
            src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
            caption: "Nueva landing para programa de temporada o membresia."
          },
          {
            src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
            caption: "Bloque visual actualizado para campaña y captacion."
          },
          {
            src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
            caption: "Ajustes editoriales y nuevas piezas para que la web siga viva."
          }
        ]
      },
      {
        type: "sticky-process",
        title: "Como se articula el soporte evolutivo",
        steps: [
          {
            title: "Roadmap mensual",
            body: "Se priorizan mejoras, paginas y tareas en ciclos claros para no trabajar a salto de urgencia."
          },
          {
            title: "Produccion continua",
            body: "Cada iteracion mantiene la coherencia visual y tecnica de la plataforma ya activa."
          },
          {
            title: "Revision y despliegue",
            body: "Las mejoras salen revisadas y listas para publicar sin convertir cada cambio en un mini proyecto caotico."
          }
        ]
      },
      {
        type: "booking-panel",
        title: "Pensado para marcas que ya estan activas",
        body: "Este servicio encaja cuando la web ya existe, pero necesita crecer, corregirse o sostener lanzamientos con una base fiable y cuidada.",
        bullets: ["Bolsa de horas o retainer", "Nuevas secciones y campañas", "Optimización y soporte continuo"]
      },
      {
        type: "cta-floating",
        title: "La web no termina al publicar",
        body: "Si necesitas una base que siga mejorando sin rehacer todo cada dos meses, esta linea es la correcta.",
        cta: "Quiero soporte evolutivo"
      }
    ] satisfies DemoBlock[]
  })
] as const satisfies readonly ServiceTypeDemoPage[];

export function getServiceTypeDemoBySlug(slug: string) {
  return serviceTypeDemos.find((demo) => demo.slug === slug) ?? null;
}

export function getServiceTypeDemoByServiceSlug(serviceSlug: string) {
  return serviceTypeDemos.find((demo) => demo.serviceSlug === serviceSlug) ?? null;
}

export function getServiceTypeDemoEntries() {
  return serviceTypeDemos.map((demo) => ({
    slug: demo.slug,
    updatedAt: demo.updatedAt
  }));
}

export function getServiceTypeDemoHref(serviceSlug: string) {
  const demo = getServiceTypeDemoByServiceSlug(serviceSlug);
  return demo
    ? buildCanonicalDemoPath(demo.slug, {
        sector: demo.sector
      })
    : "/catalogo";
}
