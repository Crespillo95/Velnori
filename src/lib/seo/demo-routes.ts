import type { Locale } from "@/lib/i18n/config";
import {
  getCatalogSectorLabel,
  getCatalogSectorLocalizedLabel,
  resolveCatalogSectorSlug
} from "@/lib/seo/catalog-taxonomy";

export type DemoRouteFallback = {
  categorySlug?: string | null;
  sector?: string | null;
};

export type DemoSeoRoute = {
  legacySlug: string;
  sectorSlug: string;
  sectorLabel: string;
  seoSlug: string;
  seoLabel: string;
  catalogSectorSlug?: string;
  reason: string;
};

const demoSeoRoutes = [
  {
    legacySlug: "web-corporativa-premium",
    sectorSlug: "consultoras",
    sectorLabel: "Consultoras",
    seoSlug: "web-corporativa-para-consultora",
    seoLabel: "Web corporativa para consultora",
    reason: "El slug antiguo era correcto pero demasiado genérico; el nuevo añade intención comercial y tipo de cliente."
  },
  {
    legacySlug: "landing-page-captacion",
    sectorSlug: "captacion-de-leads",
    sectorLabel: "Captación de leads",
    seoSlug: "landing-page-de-captacion",
    seoLabel: "Landing page de captación",
    reason: "Se mantiene la intención principal y se refuerza la búsqueda comercial orientada a conversión."
  },
  {
    legacySlug: "agentic-ai-waitlist",
    sectorSlug: "agentic-ai",
    sectorLabel: "Agentic AI",
    seoSlug: "landing-page-agentic-ai",
    seoLabel: "Landing page de Agentic AI",
    reason: "Se mantiene el término técnico con demanda real, pero la URL deja clara la intención comercial de lanzamiento."
  },
  {
    legacySlug: "electricista-urgente-premium",
    sectorSlug: "electricistas",
    sectorLabel: "Electricistas",
    seoSlug: "electricista-urgente-premium",
    seoLabel: "Electricista urgente premium",
    catalogSectorSlug: "electricistas",
    reason: "La demo responde a una intención local y urgente; la URL mantiene esa lectura comercial de forma directa."
  },
  {
    legacySlug: "instalaciones-electricas-hogar-negocio",
    sectorSlug: "electricistas",
    sectorLabel: "Electricistas",
    seoSlug: "instalaciones-electricas-hogar-negocio",
    seoLabel: "Instalaciones eléctricas hogar y negocio",
    catalogSectorSlug: "electricistas",
    reason: "Se aterriza el servicio a una búsqueda real del sector y se evita un slug marcario o demasiado abstracto."
  },
  {
    legacySlug: "instalaciones-domotica-premium",
    sectorSlug: "electricistas",
    sectorLabel: "Electricistas",
    seoSlug: "instalacion-domotica-hogar-negocio",
    seoLabel: "Instalación domótica para hogar y negocio",
    catalogSectorSlug: "electricistas",
    reason: "La URL explica mejor la intención comercial que un nombre de demo interno y conecta con búsquedas de instalaciones inteligentes."
  },
  {
    legacySlug: "reformas-integrales-viviendas-premium",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "empresa-reformas-integrales-viviendas",
    seoLabel: "Empresa de reformas integrales de viviendas",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "Se formula como búsqueda comercial natural para captar reformas residenciales de ticket medio-alto."
  },
  {
    legacySlug: "reforma-cocinas-premium",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reforma-cocina-premium",
    seoLabel: "Reforma de cocina premium",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "El slug deja clara la especialidad principal y se alinea con búsquedas de alta intención del vertical."
  },
  {
    legacySlug: "reforma-banos-moderna",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reforma-bano-moderna",
    seoLabel: "Reforma de baño moderna",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "Se prioriza una consulta local y comercial sencilla frente a un slug de demo poco útil para SEO."
  },
  {
    legacySlug: "rehabilitacion-y-obra-pequena",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "rehabilitacion-y-obra-pequena",
    seoLabel: "Rehabilitación y obra pequeña",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL refleja con precisión el tipo de servicio práctico que busca este cliente final o profesional."
  },
  {
    legacySlug: "reformas-e-instalaciones-integrales",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reformas-e-instalaciones-integrales",
    seoLabel: "Reformas e instalaciones integrales",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL hace explícita la propuesta de valor de empresa mixta y ayuda a captar la intención de solución integral."
  },
  {
    legacySlug: "estudio-reforma-integral-arquitectonica",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reforma-integral-premium-arquitectonica",
    seoLabel: "Reforma integral premium arquitectónica",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "Se formula como una búsqueda premium y arquitectónica que explica mejor el posicionamiento editorial del demo."
  },
  {
    legacySlug: "cocinas-de-autor-luz-natural",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reforma-cocina-de-autor",
    seoLabel: "Reforma de cocina de autor",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL prioriza una intención comercial aspiracional y especializada para cocina premium."
  },
  {
    legacySlug: "banos-funcionales-diseno-claro",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reforma-bano-funcional-diseno-claro",
    seoLabel: "Reforma de baño funcional con diseño claro",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "Se refuerza la lectura comercial del demo: baño moderno, claro y de decisión rápida."
  },
  {
    legacySlug: "reformas-familiares-confianza-cercana",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "empresa-reformas-familiares",
    seoLabel: "Empresa de reformas familiares",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL baja el concepto a una búsqueda natural para empresas de trato cercano y confianza."
  },
  {
    legacySlug: "rehabilitacion-corporativa-solvencia-tecnica",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "rehabilitacion-solvencia-tecnica",
    seoLabel: "Rehabilitación con solvencia técnica",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL comunica mejor el enfoque corporativo y técnico que el slug interno de la demo."
  },
  {
    legacySlug: "interiorismo-ejecucion-premium",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "interiorismo-y-reforma-premium",
    seoLabel: "Interiorismo y reforma premium",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "Se aterriza la propuesta en una búsqueda comercial clara para estudios de interiorismo con obra."
  },
  {
    legacySlug: "reforma-rapida-presupuesto-agil",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reforma-rapida-presupuesto-agil",
    seoLabel: "Reforma rápida con presupuesto ágil",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL mantiene intacta la promesa principal y encaja muy bien con búsquedas de intención directa."
  },
  {
    legacySlug: "reforma-locales-comerciales-b2b",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reforma-local-comercial-b2b",
    seoLabel: "Reforma de local comercial B2B",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "Se refuerza el foco en local comercial y encaje B2B frente a un slug interno menos indexable."
  },
  {
    legacySlug: "transformaciones-before-after-vivienda",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "before-after-reformas-vivienda",
    seoLabel: "Before after de reformas de vivienda",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL publica el ángulo principal de la demo y conecta con una intención muy visual del vertical."
  },
  {
    legacySlug: "reformas-integrales-instalaciones-coordinadas",
    sectorSlug: "empresas-de-reformas",
    sectorLabel: "Empresas de reformas",
    seoSlug: "reformas-integrales-con-instalaciones",
    seoLabel: "Reformas integrales con instalaciones",
    catalogSectorSlug: "empresas-de-reformas",
    reason: "La URL resume mejor la ventaja competitiva de solución completa y coordinación técnica."
  },
  {
    legacySlug: "portfolio-visual",
    sectorSlug: "estudios-creativos",
    sectorLabel: "Estudios creativos",
    seoSlug: "portfolio-web-estudio-creativo",
    seoLabel: "Portfolio web para estudio creativo",
    reason: "El slug anterior era demasiado abstracto; ahora explica para qué negocio encaja la demo."
  },
  {
    legacySlug: "ecommerce-visual",
    sectorSlug: "tiendas-online",
    sectorLabel: "Tiendas online",
    seoSlug: "tienda-online-skincare-premium",
    seoLabel: "Tienda online skincare premium",
    catalogSectorSlug: "tiendas-online",
    reason: "Se aterriza la búsqueda a tienda online y al vertical real del ejemplo en lugar de un término de servicio ambiguo."
  },
  {
    legacySlug: "maison-ava-editorial-demo",
    sectorSlug: "tiendas-online",
    sectorLabel: "Tiendas online",
    seoSlug: "tienda-online-moda-premium",
    seoLabel: "Tienda online de moda premium",
    catalogSectorSlug: "tiendas-online",
    reason: "Se elimina el slug marcario en inglés y se aterriza la intención real de búsqueda para un ecommerce editorial de moda."
  },
  {
    legacySlug: "vetra-carry-demo",
    sectorSlug: "tiendas-online",
    sectorLabel: "Tiendas online",
    seoSlug: "tienda-online-bolsos-tote",
    seoLabel: "Tienda online de bolsos tote",
    catalogSectorSlug: "tiendas-online",
    reason: "La nueva URL describe el nicho de producto y evita un slug de marca interna poco escalable."
  },
  {
    legacySlug: "nacar-estates-demo",
    sectorSlug: "inmobiliarias",
    sectorLabel: "Inmobiliarias",
    seoSlug: "web-inmobiliaria-premium",
    seoLabel: "Web inmobiliaria premium",
    catalogSectorSlug: "inmobiliarias",
    reason: "La URL publica aterriza la demo como búsqueda comercial clara para agencia inmobiliaria premium sin depender del nombre de marca interna."
  },
  {
    legacySlug: "web-para-eventos",
    sectorSlug: "eventos",
    sectorLabel: "Eventos",
    seoSlug: "web-para-evento-premium",
    seoLabel: "Web para evento premium",
    catalogSectorSlug: "eventos",
    reason: "La URL mantiene el concepto principal y lo simplifica hacia una consulta más natural."
  },
  {
    legacySlug: "ashen-order",
    sectorSlug: "eventos",
    sectorLabel: "Eventos",
    seoSlug: "landing-page-evento-inmersivo",
    seoLabel: "Landing page para evento inmersivo",
    catalogSectorSlug: "eventos",
    reason: "Se sustituye una marca interna por una intención comercial que sí puede captar búsquedas del vertical experiencial."
  },
  {
    legacySlug: "noxa-club-demo",
    sectorSlug: "eventos",
    sectorLabel: "Eventos",
    seoSlug: "premium-nightclub",
    seoLabel: "Premium nightclub",
    catalogSectorSlug: "eventos",
    reason: "La URL publica usa un slug corto en inglés, claro y comercial para una demo de discoteca premium futurista."
  },
  {
    legacySlug: "web-para-restaurantes",
    sectorSlug: "restaurantes",
    sectorLabel: "Restaurantes",
    seoSlug: "web-restaurante-premium",
    seoLabel: "Web para restaurante premium",
    catalogSectorSlug: "restaurantes",
    reason: "Se evita una frase de servicio demasiado larga y se alinea con una intención de búsqueda comercial clara."
  },
  {
    legacySlug: "fine-dining-contemporaneo",
    sectorSlug: "fine-dining",
    sectorLabel: "Fine dining",
    seoSlug: "web-restaurante-fine-dining",
    seoLabel: "Web para restaurante fine dining",
    catalogSectorSlug: "restaurantes",
    reason: "La demo representa un restaurante de alta cocina; la URL publica aterriza el vertical premium con una busqueda mucho mas precisa."
  },
  {
    legacySlug: "gastrobar-urbano-premium",
    sectorSlug: "gastrobares",
    sectorLabel: "Gastrobares",
    seoSlug: "web-gastrobar-urbano",
    seoLabel: "Web para gastrobar urbano",
    catalogSectorSlug: "restaurantes",
    reason: "Se pasa de un slug interno a una intención comercial clara para locales de cocina informal premium y barra activa."
  },
  {
    legacySlug: "pub-elegante-clasico-renovado",
    sectorSlug: "pubs",
    sectorLabel: "Pubs elegantes",
    seoSlug: "web-pub-elegante",
    seoLabel: "Web para pub elegante",
    catalogSectorSlug: "restaurantes",
    reason: "La URL publica describe el tipo real de local y elimina un nombre interno poco util para SEO."
  },
  {
    legacySlug: "cocktail-bar-nocturno-sofisticado",
    sectorSlug: "coctelerias",
    sectorLabel: "Cocktail bars",
    seoSlug: "web-cocktail-bar-premium",
    seoLabel: "Web para cocktail bar premium",
    catalogSectorSlug: "restaurantes",
    reason: "Se alinea la demo con una busqueda directa del vertical nightlife premium y no con un nombre ficticio."
  },
  {
    legacySlug: "rooftop-bar-moderno-premium",
    sectorSlug: "rooftop-bars",
    sectorLabel: "Rooftop bars",
    seoSlug: "web-rooftop-bar-moderno",
    seoLabel: "Web para rooftop bar moderno",
    catalogSectorSlug: "restaurantes",
    reason: "La nueva URL comunica con claridad que la demo vende una terraza panoramica premium y su propuesta de reserva."
  },
  {
    legacySlug: "sports-bar-premium-experience",
    sectorSlug: "sports-bars",
    sectorLabel: "Sports bars",
    seoSlug: "web-sports-bar-premium",
    seoLabel: "Web para sports bar premium",
    catalogSectorSlug: "restaurantes",
    reason: "La URL publica baja la demo a un vertical especifico y diferencia el enfoque premium frente a un sports bar genérico."
  },
  {
    legacySlug: "cafeteria-brunch-sofisticada",
    sectorSlug: "cafeterias",
    sectorLabel: "Cafeterias y brunch",
    seoSlug: "web-cafeteria-brunch-premium",
    seoLabel: "Web para cafeteria brunch premium",
    catalogSectorSlug: "restaurantes",
    reason: "Se sustituye el slug interno por una intención de búsqueda mucho más cercana al negocio real del ejemplo."
  },
  {
    legacySlug: "wine-bar-tapas-contemporaneo",
    sectorSlug: "wine-bars",
    sectorLabel: "Wine bars y tapas",
    seoSlug: "web-wine-bar-tapas-moderno",
    seoLabel: "Web para wine bar y tapas moderno",
    catalogSectorSlug: "restaurantes",
    reason: "La nueva URL explica el nicho de vino por copas y tapas contemporaneas con mucho mas valor semantico."
  },
  {
    legacySlug: "casa-mares-boutique-hotel",
    sectorSlug: "hoteles",
    sectorLabel: "Hoteles boutique",
    seoSlug: "web-hotel-boutique-premium",
    seoLabel: "Web para hotel boutique premium",
    catalogSectorSlug: "hoteles",
    reason: "La URL publica aterriza la demo en una intención comercial clara para alojamiento boutique, sin arrastrar un slug de marca interna."
  },
  {
    legacySlug: "web-interiorismo-arquitectura",
    sectorSlug: "interiorismo-arquitectura",
    sectorLabel: "Interiorismo y arquitectura",
    seoSlug: "web-para-estudio-de-interiorismo",
    seoLabel: "Web para estudio de interiorismo",
    catalogSectorSlug: "interiorismo-arquitectura",
    reason: "El nuevo slug prioriza la búsqueda del cliente final y elimina la estructura demasiado técnica."
  },
  {
    legacySlug: "web-marca-personal",
    sectorSlug: "marca-personal",
    sectorLabel: "Marca personal",
    seoSlug: "web-marca-personal-consultora",
    seoLabel: "Web de marca personal para consultora",
    reason: "Se mantiene la intención principal y se añade contexto de negocio para hacer la URL más específica."
  },
  {
    legacySlug: "curated-library-platform",
    sectorSlug: "plataformas-editoriales",
    sectorLabel: "Plataformas editoriales",
    seoSlug: "plataforma-biblioteca-digital",
    seoLabel: "Plataforma de biblioteca digital",
    catalogSectorSlug: "editorial-platforms",
    reason: "La URL pasa de un nombre de producto en inglés a una intención descriptiva y más escalable en español."
  },
  {
    legacySlug: "rediseno-web-premium",
    sectorSlug: "rediseno-web",
    sectorLabel: "Rediseño web",
    seoSlug: "rediseno-web-para-negocio-premium",
    seoLabel: "Rediseño web para negocio premium",
    reason: "La demo representa un servicio de rediseño, no un sector clásico; la URL pasa a expresar esa intención de contratación."
  },
  {
    legacySlug: "mantenimiento-evolucion-web",
    sectorSlug: "mantenimiento-web",
    sectorLabel: "Mantenimiento web",
    seoSlug: "mantenimiento-web-evolutivo",
    seoLabel: "Mantenimiento web evolutivo",
    reason: "Se aclara el servicio buscado y se evita un slug demasiado largo y genérico."
  },
  {
    legacySlug: "atelier-norte-barber-demo",
    sectorSlug: "barberias",
    sectorLabel: "Barberías",
    seoSlug: "web-barberia-premium-reservas-madrid",
    seoLabel: "Web para barbería premium con reservas en Madrid",
    catalogSectorSlug: "barberias",
    reason: "La URL prioriza intención local y de reserva, que es la ruta comercial más clara para una barbería premium."
  },
  {
    legacySlug: "monarch-frame-barber-demo",
    sectorSlug: "barberias",
    sectorLabel: "Barberías",
    seoSlug: "web-barberia-premium-dinamica",
    seoLabel: "Web para barbería premium dinámica",
    catalogSectorSlug: "barberias",
    reason: "Se elimina el sufijo demo y se describe mejor la propuesta visual diferencial."
  },
  {
    legacySlug: "obsidian-house-barber-demo",
    sectorSlug: "barberias",
    sectorLabel: "Barberías",
    seoSlug: "web-barberia-premium-editorial",
    seoLabel: "Web para barbería premium editorial",
    catalogSectorSlug: "barberias",
    reason: "Se elimina el sufijo demo y se diferencia el enfoque editorial frente a otras barberías del catálogo."
  },
  {
    legacySlug: "aurea-dental-demo",
    sectorSlug: "clinicas-dentales",
    sectorLabel: "Clínicas dentales",
    seoSlug: "web-clinica-dental-premium",
    seoLabel: "Web para clínica dental premium",
    catalogSectorSlug: "clinicas-dentales",
    reason: "Se sustituye un nombre de demo poco indexable por una combinación de negocio + propuesta comercial."
  },
  {
    legacySlug: "premium-lawyer-demo",
    sectorSlug: "despachos-de-abogados",
    sectorLabel: "Despachos de abogados",
    seoSlug: "web-para-despacho-de-abogados",
    seoLabel: "Web para despacho de abogados",
    catalogSectorSlug: "despachos-de-abogados",
    reason: "Se corrige un slug anglicado y demasiado genérico para alinearlo con la búsqueda real del mercado hispano."
  },
  {
    legacySlug: "sora-sushi-buffet-demo",
    sectorSlug: "restaurantes",
    sectorLabel: "Restaurantes",
    seoSlug: "web-restaurante-japones-buffet",
    seoLabel: "Web para restaurante japonés buffet",
    catalogSectorSlug: "restaurantes",
    reason: "La nueva URL aterriza el tipo de restaurante y elimina el sufijo demo."
  },
  {
    legacySlug: "ember-stack-demo",
    sectorSlug: "hamburgueserias",
    sectorLabel: "Hamburgueserías",
    seoSlug: "web-hamburgueseria-premium",
    seoLabel: "Web para hamburguesería premium",
    catalogSectorSlug: "restaurantes",
    reason: "Se baja a un vertical con intención de búsqueda mucho más clara que un nombre de marca ficticia."
  },
  {
    legacySlug: "butter-bloom-demo",
    sectorSlug: "pastelerias",
    sectorLabel: "Pastelerías",
    seoSlug: "web-pasteleria-boutique",
    seoLabel: "Web para pastelería boutique",
    catalogSectorSlug: "restaurantes",
    reason: "Se convierte una URL de marca en una URL descriptiva centrada en el negocio real que intentaría posicionarse."
  },
  {
    legacySlug: "atlas-memoir-demo",
    sectorSlug: "fotografia-de-eventos",
    sectorLabel: "Fotografía de eventos",
    seoSlug: "web-fotografia-de-eventos",
    seoLabel: "Web para fotografía de eventos",
    catalogSectorSlug: "eventos",
    reason: "La nueva URL refleja mejor el negocio visible en la demo y elimina el slug de marca interna."
  },
  {
    legacySlug: "forge-fitness-club-demo",
    sectorSlug: "gimnasios-fitness",
    sectorLabel: "Gimnasios y fitness",
    seoSlug: "web-gimnasio-boutique",
    seoLabel: "Web para gimnasio boutique",
    catalogSectorSlug: "gimnasios-fitness",
    reason: "Se cambia una marca ficticia por una consulta de búsqueda más directa y comercial."
  },
  {
    legacySlug: "serein-atelier-demo",
    sectorSlug: "tiendas-online",
    sectorLabel: "Tiendas online",
    seoSlug: "tienda-online-cosmetica-natural",
    seoLabel: "Tienda online de cosmética natural",
    catalogSectorSlug: "tiendas-online",
    reason: "La demo representa un ecommerce de cosmética; la URL ahora lo expresa de forma explícita."
  },
  {
    legacySlug: "kova-habitat-demo",
    sectorSlug: "tiendas-online",
    sectorLabel: "Tiendas online",
    seoSlug: "tienda-online-mobiliario-de-diseno",
    seoLabel: "Tienda online de mobiliario de diseño",
    catalogSectorSlug: "tiendas-online",
    reason: "Se sustituye un nombre de concepto en inglés por una intención descriptiva alineada con el nicho real del ecommerce."
  },
  {
    legacySlug: "liora-form-demo",
    sectorSlug: "tiendas-online",
    sectorLabel: "Tiendas online",
    seoSlug: "tienda-online-muebles-premium",
    seoLabel: "Tienda online de muebles premium",
    catalogSectorSlug: "tiendas-online",
    reason: "Se elimina el slug en inglés y se clarifica el tipo de ecommerce que representa la demo."
  },
  {
    legacySlug: "aster-supply-store",
    sectorSlug: "tiendas-online",
    sectorLabel: "Tiendas online",
    seoSlug: "design-object-store",
    seoLabel: "Design object store",
    catalogSectorSlug: "tiendas-online",
    reason: "La demo se posiciona como concept store de objetos y accesorios; la URL pública usa un slug corto en inglés y mantiene una intención comercial clara."
  },
  {
    legacySlug: "vet-clinic-crm-demo",
    sectorSlug: "clinicas-veterinarias",
    sectorLabel: "Clínicas veterinarias",
    seoSlug: "software-para-clinica-veterinaria",
    seoLabel: "Software para clínica veterinaria",
    catalogSectorSlug: "clinicas-veterinarias",
    reason: "No es una web comercial clásica, sino una demo operativa; la URL lo comunica mejor y evita ambigüedad."
  },
  {
    legacySlug: "industrial-manufacturing-plant",
    sectorSlug: "fabricacion-industrial",
    sectorLabel: "Fabricación industrial",
    seoSlug: "web-fabricacion-industrial-b2b",
    seoLabel: "Web de fabricación industrial B2B",
    catalogSectorSlug: "fabricacion-industrial",
    reason: "La nueva URL reemplaza una descripción interna en inglés por una consulta B2B mucho más natural y posicionable."
  },
  {
    legacySlug: "business-automation-software",
    sectorSlug: "software-automatizacion",
    sectorLabel: "Software y automatización",
    seoSlug: "business-automation-software",
    seoLabel: "Software de automatización empresarial",
    catalogSectorSlug: "software-automatizacion",
    reason: "La demo se orienta a una intención SaaS B2B clara, con una URL que explica producto y tipo de comprador sin caer en buzzwords vacíos."
  },
  {
    legacySlug: "vanta-pulse-demo",
    sectorSlug: "marcas-de-producto",
    sectorLabel: "Marcas de producto",
    seoSlug: "landing-page-producto-premium",
    seoLabel: "Landing page de producto premium",
    catalogSectorSlug: "tiendas-online",
    reason: "La demo estaba huérfana del sistema SEO; se integra con una intención clara para marcas DTC y páginas de producto."
  }
] as const satisfies readonly DemoSeoRoute[];

const demoRouteByLegacySlug = new Map<string, DemoSeoRoute>();
const demoRouteByPublicRoute = new Map<string, DemoSeoRoute>();

const demoSectorLocalization = {
  "agentic-ai": { es: { label: "Agentic AI", slug: "agentic-ai" }, en: { label: "Agentic AI", slug: "agentic-ai" } },
  barberias: { es: { label: "Barberías", slug: "barberias" }, en: { label: "Barbershops", slug: "barbershops" } },
  cafeterias: { es: { label: "Cafeterías", slug: "cafeterias" }, en: { label: "Cafes", slug: "cafes" } },
  "captacion-de-leads": { es: { label: "Captación de leads", slug: "captacion-de-leads" }, en: { label: "Lead generation", slug: "lead-generation" } },
  "clinicas-dentales": { es: { label: "Clínicas dentales", slug: "clinicas-dentales" }, en: { label: "Dental clinics", slug: "dental-clinics" } },
  "clinicas-veterinarias": { es: { label: "Clínicas veterinarias", slug: "clinicas-veterinarias" }, en: { label: "Veterinary clinics", slug: "veterinary-clinics" } },
  coctelerias: { es: { label: "Coctelerías", slug: "coctelerias" }, en: { label: "Cocktail bars", slug: "cocktail-bars" } },
  consultoras: { es: { label: "Consultoras", slug: "consultoras" }, en: { label: "Consultancies", slug: "consultancies" } },
  "despachos-de-abogados": { es: { label: "Despachos de abogados", slug: "despachos-de-abogados" }, en: { label: "Law firms", slug: "law-firms" } },
  electricistas: { es: { label: "Electricistas", slug: "electricistas" }, en: { label: "Electricians", slug: "electricians" } },
  "empresas-de-reformas": { es: { label: "Empresas de reformas", slug: "empresas-de-reformas" }, en: { label: "Renovation contractors", slug: "renovation-contractors" } },
  "estudios-creativos": { es: { label: "Estudios creativos", slug: "estudios-creativos" }, en: { label: "Creative studios", slug: "creative-studios" } },
  eventos: { es: { label: "Eventos", slug: "eventos" }, en: { label: "Events", slug: "events" } },
  "fabricacion-industrial": { es: { label: "Fabricación industrial", slug: "fabricacion-industrial" }, en: { label: "Industrial manufacturing", slug: "industrial-manufacturing" } },
  "fine-dining": { es: { label: "Fine dining", slug: "fine-dining" }, en: { label: "Fine dining", slug: "fine-dining" } },
  "fotografia-de-eventos": { es: { label: "Fotografía de eventos", slug: "fotografia-de-eventos" }, en: { label: "Event photography", slug: "event-photography" } },
  gastrobares: { es: { label: "Gastrobares", slug: "gastrobares" }, en: { label: "Gastro bars", slug: "gastro-bars" } },
  hoteles: { es: { label: "Hoteles", slug: "hoteles" }, en: { label: "Hotels", slug: "hotels" } },
  "gimnasios-fitness": { es: { label: "Gimnasios y fitness", slug: "gimnasios-fitness" }, en: { label: "Gyms and fitness", slug: "gyms-fitness" } },
  hamburgueserias: { es: { label: "Hamburgueserías", slug: "hamburgueserias" }, en: { label: "Burger restaurants", slug: "burger-restaurants" } },
  "interiorismo-arquitectura": { es: { label: "Interiorismo y arquitectura", slug: "interiorismo-arquitectura" }, en: { label: "Interior design and architecture", slug: "interior-design-architecture" } },
  "mantenimiento-web": { es: { label: "Mantenimiento web", slug: "mantenimiento-web" }, en: { label: "Website maintenance", slug: "website-maintenance" } },
  "marca-personal": { es: { label: "Marca personal", slug: "marca-personal" }, en: { label: "Personal branding", slug: "personal-branding" } },
  "marcas-de-producto": { es: { label: "Marcas de producto", slug: "marcas-de-producto" }, en: { label: "Product brands", slug: "product-brands" } },
  pastelerias: { es: { label: "Pastelerías", slug: "pastelerias" }, en: { label: "Bakeries", slug: "bakeries" } },
  "plataformas-editoriales": { es: { label: "Plataformas editoriales", slug: "plataformas-editoriales" }, en: { label: "Editorial platforms", slug: "editorial-platforms" } },
  pubs: { es: { label: "Pubs", slug: "pubs" }, en: { label: "Pubs", slug: "pubs" } },
  "rediseno-web": { es: { label: "Rediseño web", slug: "rediseno-web" }, en: { label: "Website redesign", slug: "website-redesign" } },
  restaurantes: { es: { label: "Restaurantes", slug: "restaurantes" }, en: { label: "Restaurants", slug: "restaurants" } },
  "rooftop-bars": { es: { label: "Rooftop bars", slug: "rooftop-bars" }, en: { label: "Rooftop bars", slug: "rooftop-bars" } },
  "software-automatizacion": {
    es: { label: "Software y automatización", slug: "software-automatizacion" },
    en: { label: "Automation software", slug: "automation-software" }
  },
  "sports-bars": { es: { label: "Sports bars", slug: "sports-bars" }, en: { label: "Sports bars", slug: "sports-bars" } },
  "tiendas-online": { es: { label: "Tiendas online", slug: "tiendas-online" }, en: { label: "Ecommerce", slug: "ecommerce" } },
  "wine-bars": { es: { label: "Wine bars", slug: "wine-bars" }, en: { label: "Wine bars", slug: "wine-bars" } }
} as const;

for (const route of demoSeoRoutes) {
  demoRouteByLegacySlug.set(route.legacySlug, route);
  demoRouteByPublicRoute.set(`${route.sectorSlug}/${route.seoSlug}`, route);
}

function normalizeText(value?: string | null) {
  return value?.replace(/\s+/g, " ").trim() ?? "";
}

export function slugifyRouteSegment(value?: string | null) {
  const normalized = normalizeText(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

  return normalized || "catalogo-web";
}

function resolveFallbackDemoSectorSlug(fallback?: DemoRouteFallback) {
  const categorySlug = resolveCatalogSectorSlug(fallback?.categorySlug);

  if (categorySlug) {
    return categorySlug;
  }

  const sectorValue = normalizeText(fallback?.sector);

  if (!sectorValue) {
    return "catalogo-web";
  }

  const canonicalSector = resolveCatalogSectorSlug(slugifyRouteSegment(sectorValue));

  if (canonicalSector) {
    return canonicalSector;
  }

  return slugifyRouteSegment(sectorValue);
}

export function getDemoSeoRouteByLegacySlug(slug: string) {
  return demoRouteByLegacySlug.get(slug) ?? null;
}

export function getDemoSeoRouteByPublicRoute(sectorSlug: string, seoSlug: string) {
  return demoRouteByPublicRoute.get(`${sectorSlug}/${seoSlug}`) ?? null;
}

export function getAllDemoSeoRoutes() {
  return [...demoSeoRoutes];
}

export function buildCanonicalDemoPath(legacySlug: string, fallback?: DemoRouteFallback) {
  const route = getDemoSeoRouteByLegacySlug(legacySlug);

  if (route) {
    return `/demos/${route.sectorSlug}/${route.seoSlug}`;
  }

  return `/demos/${resolveFallbackDemoSectorSlug(fallback)}/${legacySlug}`;
}

export function getCanonicalDemoBackHref(_legacySlug: string, _fallback?: DemoRouteFallback) {
  return "/catalogo";
}

export function getDemoSectorLocalizedSlug(slug?: string | null, locale: Locale = "es") {
  const key = normalizeText(slug);

  if (!key) {
    return null;
  }

  const localized = demoSectorLocalization[key as keyof typeof demoSectorLocalization];

  if (localized) {
    return localized[locale].slug;
  }

  const catalogLabel = resolveCatalogSectorSlug(key);

  if (catalogLabel) {
    return catalogLabel;
  }

  return key;
}

export function resolveDemoSectorSlugFromLocale(slug?: string | null, locale: Locale = "es") {
  const key = normalizeText(slug);

  if (!key) {
    return null;
  }

  const directMatch = demoSectorLocalization[key as keyof typeof demoSectorLocalization];

  if (directMatch) {
    return key;
  }

  for (const [internalSlug, localized] of Object.entries(demoSectorLocalization)) {
    if (localized[locale].slug === key || localized.es.slug === key || localized.en.slug === key) {
      return internalSlug;
    }
  }

  return resolveCatalogSectorSlug(key) ?? key;
}

export function getDemoSectorLocalizedLabel(slug?: string | null, locale: Locale = "es") {
  const key = normalizeText(slug);

  if (!key) {
    return locale === "en" ? "Catalog" : "Catálogo";
  }

  const localized = demoSectorLocalization[key as keyof typeof demoSectorLocalization];

  if (localized) {
    return localized[locale].label;
  }

  return getCatalogSectorLocalizedLabel(key, locale);
}

export function getCanonicalDemoSectorLabel(
  legacySlug: string,
  fallback?: DemoRouteFallback,
  locale: Locale = "es"
) {
  const route = getDemoSeoRouteByLegacySlug(legacySlug);

  if (route) {
    return getDemoSectorLocalizedLabel(route.sectorSlug, locale);
  }

  if (fallback?.categorySlug) {
    return getCatalogSectorLocalizedLabel(fallback.categorySlug, locale);
  }

  const sectorValue = normalizeText(fallback?.sector);

  if (!sectorValue) {
    return locale === "en" ? "Catalog" : "Catálogo";
  }

  return locale === "en" ? getCatalogSectorLocalizedLabel(sectorValue, locale) : sectorValue;
}

export function getCanonicalDemoTitle(
  legacySlug: string,
  fallbackTitle: string,
  businessName?: string | null,
  locale: Locale = "es"
) {
  const route = getDemoSeoRouteByLegacySlug(legacySlug);

  if (!route) {
    return fallbackTitle;
  }

  const normalizedBusinessName = normalizeText(businessName);

  if (!normalizedBusinessName) {
    return locale === "en" ? fallbackTitle : route.seoLabel;
  }

  return locale === "en"
    ? `${fallbackTitle} | ${normalizedBusinessName}`
    : `${route.seoLabel} | ${normalizedBusinessName}`;
}
