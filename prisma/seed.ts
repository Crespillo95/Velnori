import {
  InvoiceStatus,
  PaymentProvider,
  PaymentStatus,
  PrismaClient,
  ProjectFileType,
  ProjectPhaseStatus,
  ProjectStatus,
  SubscriptionStatus,
  UserRole
} from "@prisma/client";
import bcrypt from "bcryptjs";

import { buildDefaultProjectPhases } from "@/lib/projects/default-phases";

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_PRODUCTION_SEED !== "true") {
    throw new Error(
      "Refusing to run destructive seed in production without ALLOW_PRODUCTION_SEED=true."
    );
  }

  await prisma.clientAccessInvite.deleteMany();
  await prisma.clientInvoice.deleteMany();
  await prisma.clientSubscription.deleteMany();
  await prisma.projectActivity.deleteMany();
  await prisma.projectPayment.deleteMany();
  await prisma.projectPhase.deleteMany();
  await prisma.projectFile.deleteMany();
  await prisma.projectUpdate.deleteMany();
  await prisma.project.deleteMany();
  await prisma.contractRequest.deleteMany();
  await prisma.clientProfile.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.sEOEntry.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.uploadedFile.deleteMany();
  await prisma.demoPage.deleteMany();
  await prisma.catalogModel.deleteMany();
  await prisma.catalogCategory.deleteMany();
  await prisma.meetingBooking.deleteMany();
  await prisma.availabilityRule.deleteMany();
  await prisma.quoteRequest.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.portfolioProject.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.service.deleteMany();
  await prisma.serviceCategory.deleteMany();
  await prisma.siteSection.deleteMany();
  await prisma.publicPage.deleteMany();
  await prisma.adminUser.deleteMany();
  await prisma.role.deleteMany();

  const seededAdminPassword = process.env.SEED_ADMIN_PASSWORD?.trim();
  const seededClientPassword = process.env.SEED_CLIENT_PASSWORD?.trim();
  const passwordHash = seededAdminPassword ? await bcrypt.hash(seededAdminPassword, 10) : null;
  const clientPasswordHash = seededClientPassword
    ? await bcrypt.hash(seededClientPassword, 10)
    : null;

  await prisma.publicPage.createMany({
    data: [
      {
        title: "Home",
        slug: "home",
        summary: "Presentacion principal del estudio.",
        heroTitle: "Webs premium que elevan posicionamiento, deseo y conversion.",
        heroBody:
          "Combinamos direccion de arte, arquitectura front-end y estrategia comercial para construir presencias digitales con impacto real.",
        template: "home"
      },
      {
        title: "Sobre el estudio",
        slug: "about",
        summary: "Posicionamiento y filosofia.",
        heroTitle: "Un estudio boutique para marcas que no quieren parecer una plantilla.",
        heroBody:
          "Diseñamos y desarrollamos experiencias web con criterio editorial, estructura comercial y ejecucion tecnica mantenible.",
        template: "about"
      },
      {
        title: "Proceso",
        slug: "process",
        summary: "Metodologia de trabajo.",
        heroTitle: "Un proceso claro para proyectos con ambicion.",
        heroBody:
          "Cada etapa esta pensada para alinear estrategia, narrativa visual, tecnologia y lanzamiento sin friccion.",
        template: "process"
      }
    ]
  });

  const brandCategory = await prisma.serviceCategory.create({
    data: {
      name: "Brand & Commerce",
      slug: "brand-commerce",
      description: "Soluciones visuales para marcas, estudios y negocios con alto valor percibido."
    }
  });

  const editorialCategory = await prisma.serviceCategory.create({
    data: {
      name: "Editorial & Portfolio",
      slug: "editorial-portfolio",
      description: "Experiencias de marca y portfolios con narrativa visual cuidada."
    }
  });

  const verticalCategory = await prisma.serviceCategory.create({
    data: {
      name: "Vertical Solutions",
      slug: "vertical-solutions",
      description: "Soluciones para sectores con necesidades específicas y fuerte carga visual."
    }
  });

  const services = [
    {
      categoryId: brandCategory.id,
      name: "Web corporativa premium",
      slug: "web-corporativa-premium",
      shortDescription: "Presencia digital de alta gama para estudios, marcas y firmas especializadas.",
      longDescription:
        "Sitio orientado a posicionar valor, credibilidad y claridad comercial con una ejecucion visual y tecnica superior.",
      benefits: [
        "Autoridad inmediata",
        "Arquitectura clara para captar leads",
        "Experiencia premium en todo el recorrido"
      ],
      idealClient: "Estudios, marcas y empresas que venden proyectos o servicios de ticket medio/alto.",
      includedFeatures: [
        "Direccion de arte y UI system",
        "CMS interno para servicios y portfolio",
        "SEO base por pagina",
        "Formularios y agenda conectada"
      ],
      deliverables: [
        "Discovery y arquitectura",
        "Diseño UI",
        "Desarrollo en Next.js",
        "QA y despliegue"
      ],
      startingPrice: 5500,
      maxPrice: 12500,
      ctaLabel: "Solicitar propuesta",
      coverImage:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: brandCategory.id,
      name: "Landing page de captacion",
      slug: "landing-page-captacion",
      shortDescription: "Landing pensada para campañas, lanzamientos o validacion comercial.",
      longDescription:
        "Pagina de alto foco orientada a conversion, velocidad de lectura y diferenciacion frente a competidores mas genericos.",
      benefits: [
        "Mensaje comercial claro",
        "Menos friccion en conversion",
        "Escalable para campañas"
      ],
      idealClient: "Marcas que necesitan captar demanda con una propuesta muy enfocada.",
      includedFeatures: [
        "Hero de campaña",
        "Bloques de prueba social",
        "FAQ orientada a objeciones",
        "Analitica base"
      ],
      deliverables: [
        "Wireframe comercial",
        "Diseño visual",
        "Desarrollo responsive"
      ],
      startingPrice: 2400,
      maxPrice: 4800,
      ctaLabel: "Reservar llamada",
      coverImage:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: editorialCategory.id,
      name: "Portfolio visual",
      slug: "portfolio-visual",
      shortDescription: "Portfolio editorial para creativos, interioristas y estudios.",
      longDescription:
        "Narrativa visual con peso de imagen, composicion cuidada y estructura preparada para vender criterio y sensibilidad.",
      benefits: [
        "Mejor percepcion de marca",
        "Mas claridad en casos y proyectos",
        "Presentacion memorable"
      ],
      idealClient: "Profesionales visuales que necesitan posicionarse con sofisticacion.",
      includedFeatures: [
        "Storytelling de proyecto",
        "Galerias inmersivas",
        "SEO para casos",
        "Contacto premium"
      ],
      deliverables: [
        "Sistema de portfolio",
        "Plantillas de caso",
        "Panel admin"
      ],
      startingPrice: 3800,
      maxPrice: 7800,
      ctaLabel: "Ver estructura",
      coverImage:
        "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: brandCategory.id,
      name: "E-commerce visual",
      slug: "ecommerce-visual",
      shortDescription: "Tienda visual para marcas que necesitan vender sin perder sofisticación.",
      longDescription:
        "Arquitectura comercial, storytelling de producto y una capa visual coherente con la marca.",
      benefits: [
        "Más valor percibido",
        "Recorridos de compra más claros",
        "Base escalable"
      ],
      idealClient: "Marcas con producto cuidado y un posicionamiento por encima de la media.",
      includedFeatures: [
        "Catálogo visual",
        "Páginas de producto",
        "Bloques editoriales",
        "Captación de leads"
      ],
      deliverables: ["UX commerce", "UI", "Desarrollo", "QA"],
      startingPrice: 7200,
      maxPrice: 14800,
      ctaLabel: "Explorar solución",
      coverImage:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: verticalCategory.id,
      name: "Web para eventos",
      slug: "web-para-eventos",
      shortDescription: "Experiencias de lanzamiento, summit o evento con narrativa, agenda y registro.",
      longDescription:
        "Diseñada para presentar el evento con claridad, ritmo visual y un flujo de inscripción ordenado.",
      benefits: ["Más deseo", "Información mejor estructurada", "Operativa más limpia"],
      idealClient: "Eventos culturales, corporativos o de marca con necesidad de una presentación elevada.",
      includedFeatures: ["Programa", "Ponentes", "Registro", "Preguntas frecuentes"],
      deliverables: ["Arquitectura del evento", "Diseño UI", "Desarrollo"],
      startingPrice: 2800,
      maxPrice: 6200,
      ctaLabel: "Solicitar enfoque",
      coverImage:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: verticalCategory.id,
      name: "Web para restaurantes",
      slug: "web-para-restaurantes",
      shortDescription: "Sitio para restaurantes y hospitality con reservas, carta y atmósfera visual.",
      longDescription:
        "Una experiencia digital que traslada ambiente, propuesta gastronómica y credibilidad operativa.",
      benefits: ["Mejor imagen", "Más reservas directas", "Carta mejor presentada"],
      idealClient: "Restaurantes, hoteles boutique y propuestas hospitality.",
      includedFeatures: ["Carta digital", "Reservas", "Galería", "Contacto"],
      deliverables: ["Estrategia visual", "Diseño", "Implementación"],
      startingPrice: 3200,
      maxPrice: 6800,
      ctaLabel: "Ver enfoque",
      coverImage:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: verticalCategory.id,
      name: "Web para interiorismo / arquitectura",
      slug: "web-interiorismo-arquitectura",
      shortDescription: "Portfolio y captación para estudios visuales donde el detalle importa.",
      longDescription:
        "Pensada para hacer justicia a proyectos espaciales, materiales, proceso y posicionamiento del estudio.",
      benefits: ["Casos mejor contados", "Percepción premium", "Captación mejor filtrada"],
      idealClient: "Estudios de interiorismo, arquitectura y diseño de espacios.",
      includedFeatures: ["Portfolio inmersivo", "Servicios", "Proceso", "Briefing"],
      deliverables: ["Narrativa", "UI editorial", "Desarrollo"],
      startingPrice: 4800,
      maxPrice: 9800,
      ctaLabel: "Solicitar propuesta",
      coverImage:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: editorialCategory.id,
      name: "Web para marca personal",
      slug: "web-marca-personal",
      shortDescription: "Posicionamiento digital para perfiles expertos, fundadores y consultores.",
      longDescription:
        "Combina autoridad, tono personal, claridad comercial y funnel hacia llamada o briefing.",
      benefits: ["Más autoridad", "Oferta más clara", "Conversión más directa"],
      idealClient: "Profesionales con oferta consultiva o creativa.",
      includedFeatures: ["Sobre mí", "Servicios", "Casos", "Reserva"],
      deliverables: ["Mensaje", "Dirección visual", "Desarrollo"],
      startingPrice: 2900,
      maxPrice: 6400,
      ctaLabel: "Reservar llamada",
      coverImage:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: brandCategory.id,
      name: "Rediseño web premium",
      slug: "rediseno-web-premium",
      shortDescription: "Replanteamiento visual, estructural y técnico para webs que ya no representan el nivel actual.",
      longDescription:
        "No es un simple refresh. Revisamos posicionamiento, jerarquía, contenido y ejecución para elevar la plataforma.",
      benefits: ["Reposicionamiento", "Mejor UX", "Base técnica más sólida"],
      idealClient: "Negocios con una web heredada o desalineada con su valor actual.",
      includedFeatures: ["Auditoría", "Nueva arquitectura", "Rediseño", "Migración"],
      deliverables: ["Diagnóstico", "Diseño", "Implementación"],
      startingPrice: 4200,
      maxPrice: 11000,
      ctaLabel: "Auditar proyecto",
      coverImage:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
    },
    {
      categoryId: brandCategory.id,
      name: "Mantenimiento / evolución web",
      slug: "mantenimiento-evolucion-web",
      shortDescription: "Soporte evolutivo para mejorar, ampliar y mantener la plataforma después del lanzamiento.",
      longDescription:
        "Ideal cuando el sitio ya está activo pero necesita mejoras continuas, nuevas secciones o soporte técnico curado.",
      benefits: ["Continuidad", "Iteración sin fricción", "Menor deuda técnica"],
      idealClient: "Marcas que quieren cuidar y evolucionar su presencia digital sin improvisar.",
      includedFeatures: ["Bolsa de horas", "Mejoras UX", "Nuevas secciones", "Soporte técnico"],
      deliverables: ["Roadmap", "Soporte continuo", "Optimización"],
      startingPrice: 450,
      maxPrice: 1900,
      ctaLabel: "Solicitar soporte",
      coverImage:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  await prisma.service.createMany({ data: services });

  const catalogCategories = [
    {
      name: "Restaurante",
      slug: "restaurante",
      description: "Modelos pensados para reservas, carta visual, ambiente y venta de experiencia.",
      shortDescription: "Hospitality con atmósfera y conversión.",
      coverImage:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Dentista",
      slug: "dentista",
      description: "Webs que combinan confianza clínica, claridad de tratamientos y captación local.",
      shortDescription: "Credibilidad, higiene visual y claridad.",
      coverImage:
        "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Electricista",
      slug: "electricista",
      description: "Modelos preparados para urgencias, confianza técnica y contacto rápido.",
      shortDescription: "Servicio directo y muy utilitario.",
      coverImage:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Abogado",
      slug: "abogado",
      description: "Despachos con tono premium, seriedad visual y estructura de especialidades.",
      shortDescription: "Autoridad y sobriedad.",
      coverImage:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Clínica estética",
      slug: "clinica-estetica",
      description: "Modelos orientados a belleza, tratamientos premium y reservas cualificadas.",
      shortDescription: "Belleza clínica con aspiración.",
      coverImage:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Peluquería",
      slug: "peluqueria",
      description: "Salones que necesitan imagen cuidada, servicios claros y reserva de cita sin perder estilo.",
      shortDescription: "Imagen, cuidado y reservas.",
      coverImage:
        "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Interiorismo",
      slug: "interiorismo",
      description: "Portfolio editorial, proyectos, servicios y proceso para estudios visuales.",
      shortDescription: "Editorial, visual y aspiracional.",
      coverImage:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Inmobiliaria",
      slug: "inmobiliaria",
      description: "Catálogo de propiedades, posicionamiento premium y captación para venta o alquiler.",
      shortDescription: "Propiedad, deseo y confianza.",
      coverImage:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"
    },
    {
      name: "Gimnasio",
      slug: "gimnasio",
      description: "Webs dinámicas para membresías, clases, coaches y venta de estilo de vida.",
      shortDescription: "Energía, comunidad y conversión.",
      coverImage:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  await prisma.catalogCategory.createMany({ data: catalogCategories });

  const categoryMap = Object.fromEntries(
    (
      await prisma.catalogCategory.findMany({
        select: { id: true, slug: true }
      })
    ).map((category) => [category.slug, category.id])
  );

  const catalogModels = [
    {
      categoryId: categoryMap.restaurante,
      name: "Ember Stack",
      slug: "ember-stack",
      subtitle: "Modelo burger premium con energía orbital, carta visual y foco en conversión.",
      description:
        "Pensado para marcas burger urbanas que necesitan una web icónica, con ordering, drops, reservas y una presencia mucho más memorable.",
      visualStyle: "Premium burger orbit",
      thumbnailImage:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80",
      features: ["Smash burgers", "Ordering", "Combos", "Reservas"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.restaurante,
      name: "Bistro Noir",
      slug: "bistro-noir",
      subtitle: "Modelo para restaurantes con ambiente sofisticado",
      description: "Carta visual, reservas y narrativa de espacio para restaurantes con ticket medio/alto.",
      visualStyle: "Dark editorial hospitality",
      thumbnailImage:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
      features: ["Carta premium", "Reservas", "Chef story", "Galería"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.dentista,
      name: "Studio Smiles",
      slug: "studio-smiles",
      subtitle: "Modelo de clínica dental con tono premium y humano",
      description: "Pensado para clínicas que quieren elevar confianza y captar primeras visitas.",
      visualStyle: "Clinical soft luxury",
      thumbnailImage:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
      features: ["Tratamientos", "Equipo", "FAQ", "Reserva"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.electricista,
      name: "Volt Pro",
      slug: "volt-pro",
      subtitle: "Modelo técnico para servicios eléctricos y urgencias",
      description: "Estructura pensada para llamadas rápidas, servicios y confianza inmediata.",
      visualStyle: "Industrial clean",
      thumbnailImage:
        "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80",
      features: ["Urgencias", "Servicios", "Cobertura", "WhatsApp"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.abogado,
      name: "Lex Eminent",
      slug: "lex-eminent",
      subtitle: "Modelo para despacho legal de imagen corporativa elevada",
      description: "Especialidades, credibilidad del equipo y CTA claros sin caer en look corporativo viejo.",
      visualStyle: "Executive editorial",
      thumbnailImage:
        "https://images.unsplash.com/photo-1528747008803-f9f0e5c0a1d4?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1528747008803-f9f0e5c0a1d4?auto=format&fit=crop&w=1200&q=80",
      features: ["Áreas legales", "Equipo", "Casos", "Consulta"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap["clinica-estetica"],
      name: "Aura Clinic",
      slug: "aura-clinic",
      subtitle: "Modelo para clínica estética con tono aspiracional",
      description: "Tratamientos, antes/después, confianza médica y experiencia premium.",
      visualStyle: "Soft luxury beauty",
      thumbnailImage:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      features: ["Tratamientos", "Doctores", "FAQ", "Cita"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.peluqueria,
      name: "Atelier Strand",
      slug: "atelier-strand",
      subtitle: "Modelo para peluquería premium con imagen y reserva integrada",
      description: "Pensado para salones que venden resultado, experiencia y recurrencia sin perder claridad comercial.",
      visualStyle: "Beauty editorial booking",
      thumbnailImage:
        "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80",
      features: ["Color", "Styling", "Reserva", "Before/after"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.interiorismo,
      name: "Casa Edit",
      slug: "casa-edit",
      subtitle: "Modelo portfolio para interiorismo y arquitectura",
      description: "Pensado para estudios visuales con portfolio protagonista y captación cualificada.",
      visualStyle: "Editorial spatial",
      thumbnailImage:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      features: ["Portfolio", "Estudio", "Proceso", "Briefing"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.inmobiliaria,
      name: "Atrium Realty",
      slug: "atrium-realty",
      subtitle: "Modelo para inmobiliaria premium con listings y captación",
      description: "Equilibrio entre imagen, propiedades destacadas y formularios cualificados.",
      visualStyle: "Luxury property",
      thumbnailImage:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
      features: ["Propiedades", "Agentes", "Zonas", "Valoración"],
      ctaLabel: "Ver demo"
    },
    {
      categoryId: categoryMap.gimnasio,
      name: "Core Athletica",
      slug: "core-athletica",
      subtitle: "Modelo para gimnasio boutique y entrenamiento premium",
      description: "Venta de membresías, clases y filosofía de marca con mucha energía visual.",
      visualStyle: "Performance editorial",
      thumbnailImage:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      features: ["Clases", "Coaches", "Membresías", "Trial"],
      ctaLabel: "Ver demo"
    }
  ];

  await prisma.catalogModel.createMany({ data: catalogModels });

  const modelMap = Object.fromEntries(
    (
      await prisma.catalogModel.findMany({
        select: { id: true, slug: true }
      })
    ).map((model) => [model.slug, model.id])
  );

  await prisma.demoPage.createMany({
    data: [
      {
        modelId: modelMap["ember-stack"],
        title: "Burger Demo",
        slug: "ember-stack-demo",
        businessName: "EMBER STACK",
        sector: "restaurante",
        styleVariant: "premium-burger-orbit",
        layoutArchetype: "premium-service",
        interactionProfile: "immersive",
        ctaMode: "order",
        navigationMode: "minimal-back",
        tagline:
          "Smash burgers, fuego real y una presencia digital diseñada para abrir apetito antes del primer scroll.",
        intro:
          "Demo premium para burger brands con hero inmersivo, menú modular, promos, reservas y ordering preparado para catálogo.",
        heroImage:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80",
        theme: "dark-luxe",
        sections: [],
        primaryCta: "Ver menú",
        secondaryCta: "Pedir ahora"
      },
      {
        modelId: modelMap["bistro-noir"],
        title: "Demo Bistro Noir",
        slug: "bistro-noir-demo",
        businessName: "Bistro Noir",
        sector: "restaurante",
        styleVariant: "night-culinary",
        layoutArchetype: "editorial-luxury",
        interactionProfile: "immersive",
        ctaMode: "reservation",
        navigationMode: "minimal-back",
        tagline: "Cocina de autor en el centro de la ciudad",
        intro: "Una demo aislada que muestra cómo se vería una web real de restaurante premium.",
        heroImage:
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
        theme: "dark-luxe",
        sections: [
          { type: "trust-bar", items: ["Reserva online", "Menú degustación", "Maridaje guiado", "Eventos privados"] },
          {
            type: "menu-showcase",
            title: "Selección de platos",
            items: [
              { name: "Vieira a la brasa", detail: "Mantequilla noisette, cítricos y hinojo", price: "24€" },
              { name: "Arroz ahumado", detail: "Bogavante, azafrán y fondo profundo", price: "32€" },
              { name: "Chocolate noir", detail: "Sal, aceite y avellana", price: "14€" }
            ]
          },
          {
            type: "gallery-masonry",
            title: "Espacio y atmósfera",
            images: [
              { src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1200&q=80", caption: "Sala principal" },
              { src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80", caption: "Barra y coctelería" },
              { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80", caption: "Private dining" }
            ]
          }
        ],
        primaryCta: "Reservar mesa",
        secondaryCta: "Ver carta"
      },
      {
        modelId: modelMap["studio-smiles"],
        title: "Demo Studio Smiles",
        slug: "studio-smiles-demo",
        businessName: "Studio Smiles",
        sector: "dentista",
        styleVariant: "clinical-premium",
        layoutArchetype: "professional-trust",
        interactionProfile: "calm",
        ctaMode: "appointment",
        navigationMode: "sticky-contact",
        tagline: "Odontología estética y rehabilitación avanzada",
        intro: "Demo de clínica dental con tono limpio, premium y orientado a confianza.",
        heroImage:
          "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
        theme: "soft-clinic",
        sections: [
          { type: "trust-bar", items: ["15 años de experiencia", "Primera valoración", "Financiación", "Respuesta en 24h"] },
          {
            type: "doctor-profiles",
            title: "Equipo médico",
            profiles: [
              { name: "Dra. Elena Serra", role: "Odontología estética", blurb: "Especialista en armonía dental y tratamientos mínimamente invasivos." },
              { name: "Dr. Pablo Ríos", role: "Implantología", blurb: "Enfoque preciso, clínico y explicado con claridad al paciente." }
            ]
          },
          {
            type: "service-columns",
            title: "Tratamientos destacados",
            items: [
              { name: "Carillas", body: "Planificación estética, mockup previo y seguimiento post tratamiento." },
              { name: "Implantes", body: "Valoración integral, cirugía guiada y reposición funcional duradera." },
              { name: "Ortodoncia", body: "Soluciones discretas con revisión clara de objetivos y tiempos." }
            ]
          },
          {
            type: "booking-panel",
            title: "Primera visita",
            body: "La cita inicial ordena contexto clínico, objetivos estéticos y plan de tratamiento.",
            bullets: ["Revisión inicial", "Fotografía clínica", "Presupuesto orientativo"]
          }
        ],
        primaryCta: "Reservar valoración",
        secondaryCta: "Ver tratamientos"
      },
      {
        modelId: modelMap["volt-pro"],
        title: "Demo Volt Pro",
        slug: "volt-pro-demo",
        businessName: "Volt Pro",
        sector: "electricista",
        styleVariant: "high-urgency",
        layoutArchetype: "local-conversion",
        interactionProfile: "fast",
        ctaMode: "call-now",
        navigationMode: "floating-cta",
        tagline: "Instalaciones, mantenimiento y urgencias eléctricas",
        intro: "Demo para captar trabajo local con una imagen más seria y menos improvisada.",
        heroImage:
          "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=80",
        theme: "industrial-clean",
        sections: [
          {
            type: "coverage-map",
            title: "Cobertura y respuesta",
            areas: ["Centro", "Norte", "Corredor del Henares", "Radio 40 km"],
            emergencyLabel: "Urgencias 24/7"
          },
          {
            type: "service-columns",
            title: "Servicios",
            items: [
              { name: "Urgencias", body: "Averías, cortes y cuadros con respuesta prioritaria." },
              { name: "Boletines", body: "Legalización y documentación con proceso simplificado." },
              { name: "Reformas eléctricas", body: "Actualización de instalaciones para vivienda y local." }
            ]
          },
          {
            type: "cta-floating",
            title: "Necesitas asistencia inmediata",
            body: "La estructura de esta demo está pensada para convertir antes de la segunda pantalla.",
            cta: "Llamar ahora"
          }
        ],
        primaryCta: "Llamar ahora",
        secondaryCta: "Pedir presupuesto"
      },
      {
        modelId: modelMap["lex-eminent"],
        title: "Demo Lex Eminent",
        slug: "lex-eminent-demo",
        businessName: "Lex Eminent",
        sector: "abogado",
        styleVariant: "executive-authority",
        layoutArchetype: "professional-trust",
        interactionProfile: "measured",
        ctaMode: "consultation",
        navigationMode: "minimal-back",
        tagline: "Derecho mercantil, civil y estrategia legal",
        intro: "Demo de despacho legal con sobriedad, contraste fino y autoridad visual contemporánea.",
        heroImage:
          "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80",
        theme: "executive-dark",
        sections: [
          { type: "metrics-band", items: ["27 años de trayectoria", "Despacho boutique", "Atención a empresa y dirección"] },
          {
            type: "practice-areas",
            title: "Áreas de práctica",
            items: [
              { name: "Mercantil", body: "Operaciones, pactos societarios y estructura jurídica para crecimiento." },
              { name: "Civil", body: "Contratos, responsabilidad y litigios con estrategia clara." },
              { name: "Compliance", body: "Prevención, protocolos y acompañamiento para dirección." }
            ]
          },
          {
            type: "sticky-process",
            title: "Cómo trabajamos",
            steps: [
              { title: "Consulta inicial", body: "Diagnóstico, urgencia y lectura del caso." },
              { title: "Estrategia", body: "Valoración de riesgos, acciones y escenarios." },
              { title: "Acompañamiento", body: "Seguimiento claro con comunicación ejecutiva." }
            ]
          }
        ],
        primaryCta: "Solicitar consulta",
        secondaryCta: "Ver especialidades"
      },
      {
        modelId: modelMap["atelier-strand"],
        title: "Demo Atelier Strand",
        slug: "atelier-strand-demo",
        businessName: "Atelier Strand",
        sector: "peluqueria",
        styleVariant: "beauty-editorial",
        layoutArchetype: "premium-service",
        interactionProfile: "guided",
        ctaMode: "booking",
        navigationMode: "sticky-contact",
        tagline: "Color, corte y styling con una presencia digital más cuidada.",
        intro: "Demo para un salón premium donde imagen, servicios y reserva conviven sin ruido ni sensación de plantilla.",
        heroImage:
          "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1400&q=80",
        theme: "editorial-light",
        sections: [
          { type: "trust-bar", items: ["Reserva online", "Color personalizado", "Styling editorial", "Diagnóstico previo"] },
          {
            type: "service-columns",
            title: "Servicios destacados",
            items: [
              { name: "Color", body: "Técnicas de rubio, corrección y matiz con acabado más refinado." },
              { name: "Corte", body: "Diseño de corte pensado para forma, mantenimiento y estilo real." },
              { name: "Styling", body: "Peinado, acabados y sesiones para eventos o presencia de marca." }
            ]
          },
          {
            type: "before-after",
            title: "Transformaciones",
            items: [
              { before: "Color plano y sin luz.", after: "Dimensión más limpia con brillo controlado.", caption: "Balayage suave" },
              { before: "Corte sin forma definida.", after: "Línea más estructurada y mejor movimiento.", caption: "Corte de precisión" },
              { before: "Melena apagada.", after: "Textura, pulido y styling de acabado editorial.", caption: "Styling final" }
            ]
          },
          {
            type: "booking-panel",
            title: "Reservar cita",
            body: "La demo prioriza servicios, transformación visible y reserva directa desde la misma escena.",
            bullets: ["Primera visita", "Asesoría de color", "Reserva online"]
          }
        ],
        primaryCta: "Reservar cita",
        secondaryCta: "Ver servicios"
      },
      {
        modelId: modelMap["casa-edit"],
        title: "Demo Casa Edit",
        slug: "casa-edit-demo",
        businessName: "Casa Edit",
        sector: "interiorismo",
        styleVariant: "portfolio-editorial",
        layoutArchetype: "visual-showcase",
        interactionProfile: "slow-editorial",
        ctaMode: "briefing",
        navigationMode: "minimal-back",
        tagline: "Interiorismo residencial con criterio editorial",
        intro: "Demo orientada a portfolio visual, servicios y captación con alto valor percibido.",
        heroImage:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
        theme: "editorial-light",
        sections: [
          {
            type: "gallery-masonry",
            title: "Selección de proyectos",
            images: [
              { src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80", caption: "Apartamento editorial" },
              { src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80", caption: "Casa serena" },
              { src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80", caption: "Proyecto integral" }
            ]
          },
          {
            type: "sticky-process",
            title: "Proceso de estudio",
            steps: [
              { title: "Lectura del espacio", body: "Identidad, luz, materiales y programa funcional." },
              { title: "Concepto", body: "Dirección visual y decisiones de atmósfera." },
              { title: "Ejecución", body: "Coordinación, detalle y cierre con criterio." }
            ]
          },
          {
            type: "service-columns",
            title: "Servicios",
            items: [
              { name: "Residencial", body: "Casas y apartamentos con narrativa material refinada." },
              { name: "Comercial", body: "Espacios de marca y hospitality con atmósfera propia." },
              { name: "Styling", body: "Ajuste final visual para editorial, venta o lanzamiento." }
            ]
          }
        ],
        primaryCta: "Solicitar briefing",
        secondaryCta: "Ver proyectos"
      },
      {
        modelId: modelMap["atrium-realty"],
        title: "Demo Atrium Realty",
        slug: "atrium-realty-demo",
        businessName: "Atrium Realty",
        sector: "inmobiliaria",
        styleVariant: "property-editorial",
        layoutArchetype: "premium-service",
        interactionProfile: "guided",
        ctaMode: "visit-request",
        navigationMode: "floating-cta",
        tagline: "Propiedades singulares para compradores exigentes",
        intro: "Demo para inmobiliaria premium con listings, zonas y contacto cualificado.",
        heroImage:
          "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80",
        theme: "property-luxe",
        sections: [
          {
            type: "gallery-masonry",
            title: "Propiedades destacadas",
            images: [
              { src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80", caption: "Ático con terraza" },
              { src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80", caption: "Villa reformada" },
              { src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80", caption: "Pied-à-terre" }
            ]
          },
          {
            type: "service-columns",
            title: "Servicios",
            items: [
              { name: "Compra", body: "Selección, visitas y negociación para comprador exigente." },
              { name: "Venta", body: "Posicionamiento visual, filtrado y captación cualificada." },
              { name: "Inversión", body: "Análisis de zonas y activos con más recorrido." }
            ]
          },
          {
            type: "booking-panel",
            title: "Solicitar visita",
            body: "La demo prioriza petición de visita y valoración en función del tipo de activo.",
            bullets: ["Visita privada", "Asesor dedicado", "Valoración en 48h"]
          }
        ],
        primaryCta: "Solicitar visita",
        secondaryCta: "Ver propiedades"
      }
    ]
  });

  const testimonial = await prisma.testimonial.create({
    data: {
      authorName: "Lucia Mendez",
      role: "Founder",
      company: "Casa Norte Studio",
      quote:
        "Pasamos de parecer una firma correcta a proyectar una marca con verdadero criterio. La web vende antes de la primera llamada.",
      isFeatured: true
    }
  });

  await prisma.portfolioProject.createMany({
    data: [
      {
        title: "Casa Norte",
        slug: "casa-norte",
        clientName: "Casa Norte Studio",
        category: "Interiorismo",
        excerpt: "Reposicionamiento digital para un estudio de interiorismo con enfoque residencial premium.",
        story:
          "La nueva plataforma reorganiza portfolio, narrativa del estudio y captacion de leads en una experiencia sobria y aspiracional.",
        challenge:
          "El estudio tenia proyectos de alto nivel pero una web que no hacia justicia a la calidad del trabajo ni guiaba a la conversion.",
        solution:
          "Creamos una estructura editorial con portfolio inmersivo, servicios claros y un sistema de contacto y presupuesto mas cualificado.",
        results: [
          "+42% solicitudes cualificadas",
          "Mejor tiempo medio en pagina",
          "Percepcion de marca claramente superior"
        ],
        tags: ["Editorial", "Interiorismo", "Lead generation"],
        coverImage:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        gallery: [
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        ],
        year: 2025,
        isFeatured: true,
        testimonialId: testimonial.id
      },
      {
        title: "Atelier Flux",
        slug: "atelier-flux",
        clientName: "Atelier Flux",
        category: "Marca personal",
        excerpt: "Portfolio visual y sistema de venta para un director creativo independiente.",
        story:
          "Desarrollamos una plataforma que mezcla portfolio, manifiesto y captacion de proyectos con una estetica sobria y tecnologica.",
        challenge:
          "Necesitaba pasar de un portfolio disperso a una presencia coherente y comercialmente util.",
        solution:
          "Se construyo una narrativa por proyectos, una pagina de servicios clara y un funnel de reunion directa.",
        results: [
          "Más consultas internacionales",
          "Mayor calidad percibida",
          "Flujo de briefing mas ordenado"
        ],
        tags: ["Portfolio", "Creative direction", "Personal brand"],
        coverImage:
          "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
        gallery: [
          "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1200&q=80"
        ],
        year: 2024
      }
    ]
  });

  await prisma.fAQ.createMany({
    data: [
      {
        question: "¿Qué tipo de páginas web hacéis?",
        answer:
          "Diseñamos y desarrollamos webs corporativas, landings de captación, portfolios visuales, webs por sector, rediseños y soluciones a medida según el tipo de negocio.",
        topic: "Servicios",
        isFeatured: true
      },
      {
        question: "¿Para qué negocios trabajáis?",
        answer:
          "Trabajamos para restaurantes, dentistas, electricistas, abogados, clínicas, interiorismo, negocios locales, marcas personales y otros servicios profesionales que necesitan una web seria y bien presentada.",
        topic: "Sectores",
        isFeatured: true
      },
      {
        question: "¿Cuánto tarda el proceso?",
        answer:
          "Depende del alcance. Una landing o una web compacta puede resolverse en pocas semanas. Una web más completa, con más estructura o módulos, necesita más tiempo. Siempre indicamos el plazo antes de empezar.",
        topic: "Plazos",
        isFeatured: true
      },
      {
        question: "¿Se puede adaptar una demo del catálogo a mi negocio?",
        answer:
          "Sí. El catálogo sirve para elegir una dirección visual y una estructura de partida. Después adaptamos diseño, contenidos, secciones y funcionalidades al negocio real.",
        topic: "Catálogo",
        isFeatured: true
      },
      {
        question: "¿Se puede pedir una web completamente a medida?",
        answer:
          "Sí. Si ninguna demo encaja del todo, planteamos una web a medida según el objetivo, el tipo de servicio y el nivel de presencia que necesita cada negocio.",
        topic: "A medida"
      },
      {
        question: "¿La web puede incluir formulario, contacto o calendario de reserva?",
        answer:
          "Sí. Podemos integrar formularios de contacto, solicitudes de presupuesto, agendas para reuniones, catálogos, FAQs y otras piezas útiles para captar y gestionar oportunidades.",
        topic: "Funcionalidades"
      },
      {
        question: "¿Cómo se solicita presupuesto?",
        answer:
          "Puedes usar el formulario de presupuesto o reservar una llamada. Revisamos sector, tipo de web, alcance y objetivos para proponerte la solución más adecuada.",
        topic: "Presupuesto"
      }
    ]
  });

  await prisma.availabilityRule.createMany({
    data: [
      {
        label: "Mañanas estudio",
        weekday: 1,
        startTime: "09:00",
        endTime: "13:00",
        durationMin: 45,
        timezone: "Europe/Madrid"
      },
      {
        label: "Tardes estudio",
        weekday: 3,
        startTime: "15:30",
        endTime: "18:30",
        durationMin: 45,
        timezone: "Europe/Madrid"
      },
      {
        label: "Viernes estrategia",
        weekday: 5,
        startTime: "10:00",
        endTime: "13:00",
        durationMin: 60,
        timezone: "Europe/Madrid"
      }
    ]
  });

  await prisma.siteSetting.createMany({
    data: [
      {
        key: "contact",
        label: "Contact data",
        group: "general",
        value: {
          phone: "+34 622 334 198",
          email: "hola@monogramastudio.com",
          city: "Madrid",
          whatsapp: "+34 622 334 198"
        }
      },
      {
        key: "cta",
        label: "Primary calls to action",
        group: "general",
        value: {
          primary: "Reservar reunion",
          secondary: "Solicitar presupuesto"
        }
      },
      {
        key: "calendar",
        label: "Calendar configuration",
        group: "integrations",
        value: {
          provider: "demo",
          defaultTimezone: "Europe/Madrid",
          bufferMinutes: 15
        }
      }
    ]
  });

  const clientUser = await prisma.user.create({
    data: {
      name: "Sofia Navarro",
      username: "sofia.navarro",
      email: "cliente@ateliernova.es",
      ...(clientPasswordHash ? { passwordHash: clientPasswordHash } : {}),
      ...(clientPasswordHash ? { passwordUpdatedAt: new Date() } : {}),
      role: UserRole.CLIENT,
      companyName: "Atelier Nova",
      phone: "+34 611 223 344",
      taxId: "B45893210",
      clientProfile: {
        create: {
          billingAddress: "Calle Almagro 28, 3A, 28010 Madrid, Espana",
          companyLegalName: "Atelier Nova Studio SL",
          vatNumber: "ESB45893210",
          stripeCustomerId: "cus_atelier_nova_mock"
        }
      }
    }
  });

  const clientProject = await prisma.project.create({
    data: {
      userId: clientUser.id,
      slug: "atelier-nova-web-corporativa",
      name: "Web corporativa premium Atelier Nova",
      description:
        "Proyecto premium con hitos validados, cobro por fases y seguimiento protegido por aceptacion y pago confirmado.",
      serviceType: "Web corporativa premium",
      totalPriceCents: 950000,
      currency: "EUR",
      status: ProjectStatus.IN_DEVELOPMENT,
      progress: 72,
      currentPhase: "Integracion final de contenidos y pulido responsive",
      nextStep: "Revision interna final y entrega del staging para aprobacion",
      lastUpdateAt: new Date("2026-03-15T10:30:00.000Z"),
      stagingUrl: "https://staging.ateliernova.velnoriweb.com",
      updates: {
        create: [
          {
            title: "Arquitectura y direccion visual cerradas",
            message:
              "La estructura principal de la web ya esta aprobada y hemos consolidado el sistema visual para desktop y mobile.",
            visibleToClient: true,
            createdAt: new Date("2026-03-05T09:00:00.000Z")
          },
          {
            title: "Integracion del contenido principal",
            message:
              "Ya estan integradas las paginas clave, formularios y primeras animaciones. Estamos ajustando espaciado, copys y calidad final.",
            visibleToClient: true,
            createdAt: new Date("2026-03-15T10:30:00.000Z")
          }
        ]
      },
      files: {
        create: [
          {
            name: "Propuesta visual inicial",
            url: "/demos/premium-lawyer-demo-cover.svg",
            type: ProjectFileType.DELIVERABLE,
            visibleToClient: true
          },
          {
            name: "Moodboard de referencias",
            url: "/demos/serein-atelier-closeup.svg",
            type: ProjectFileType.DOCUMENT,
            visibleToClient: true
          },
          {
            name: "Recursos aprobados",
            url: "/demos/serein-atelier-scene.svg",
            type: ProjectFileType.ASSET,
            visibleToClient: true
          }
        ]
      }
    }
  });

  const seededPhaseTemplates = buildDefaultProjectPhases(950000);
  const firstPhase = await prisma.projectPhase.create({
    data: {
      projectId: clientProject.id,
      ...seededPhaseTemplates[0],
      isPublished: true,
      clientAcceptedAt: new Date("2026-03-02T09:30:00.000Z"),
      paymentStatus: PaymentStatus.PAID,
      paidAt: new Date("2026-03-02T10:00:00.000Z"),
      deliveredAt: new Date("2026-03-04T18:00:00.000Z"),
      approvedAt: new Date("2026-03-05T09:00:00.000Z"),
      status: ProjectPhaseStatus.APPROVED
    }
  });

  const secondPhase = await prisma.projectPhase.create({
    data: {
      projectId: clientProject.id,
      ...seededPhaseTemplates[1],
      isPublished: true,
      clientAcceptedAt: new Date("2026-03-15T08:30:00.000Z"),
      paymentStatus: PaymentStatus.PAID,
      paidAt: new Date("2026-03-15T09:00:00.000Z"),
      status: ProjectPhaseStatus.IN_PROGRESS
    }
  });

  await prisma.projectPhase.create({
    data: {
      projectId: clientProject.id,
      ...seededPhaseTemplates[2]
    }
  });

  await prisma.projectPayment.createMany({
    data: [
      {
        clientId: clientUser.id,
        projectId: clientProject.id,
        phaseId: firstPhase.id,
        concept: `${clientProject.name} · ${firstPhase.title}`,
        paymentPhaseKey: firstPhase.paymentPhaseKey,
        provider: PaymentProvider.SYSTEM_MOCK,
        providerPaymentId: `mock_payment_${firstPhase.id}`,
        providerCheckoutId: `mock_checkout_${firstPhase.id}`,
        checkoutUrl: null,
        amountCents: firstPhase.amountCents,
        currency: "EUR",
        status: PaymentStatus.PAID,
        paidAt: new Date("2026-03-02T10:00:00.000Z")
      },
      {
        clientId: clientUser.id,
        projectId: clientProject.id,
        phaseId: secondPhase.id,
        concept: `${clientProject.name} · ${secondPhase.title}`,
        paymentPhaseKey: secondPhase.paymentPhaseKey,
        provider: PaymentProvider.SYSTEM_MOCK,
        providerPaymentId: `mock_payment_${secondPhase.id}`,
        providerCheckoutId: `mock_checkout_${secondPhase.id}`,
        checkoutUrl: null,
        amountCents: secondPhase.amountCents,
        currency: "EUR",
        status: PaymentStatus.PAID,
        paidAt: new Date("2026-03-15T09:00:00.000Z")
      }
    ]
  });

  const subscription = await prisma.clientSubscription.create({
    data: {
      userId: clientUser.id,
      planName: "Web Care Retainer",
      status: SubscriptionStatus.ACTIVE,
      billingInterval: "Mensual",
      nextBillingDate: new Date("2026-04-01T00:00:00.000Z"),
      manageBillingUrl: "https://billing.velnoriweb.com/mock/atelier-nova",
      stripeCustomerId: "cus_atelier_nova_mock",
      stripeSubscriptionId: "sub_atelier_nova_mock"
    }
  });

  await prisma.clientInvoice.createMany({
    data: [
      {
        userId: clientUser.id,
        subscriptionId: subscription.id,
        invoiceNumber: "VEL-2026-001",
        status: InvoiceStatus.PAID,
        amountCents: 180000,
        currency: "EUR",
        issuedAt: new Date("2026-02-01T00:00:00.000Z"),
        paidAt: new Date("2026-02-03T00:00:00.000Z"),
        hostedInvoiceUrl: "https://billing.velnoriweb.com/mock/VEL-2026-001",
        invoicePdfUrl: "/logo.png"
      },
      {
        userId: clientUser.id,
        subscriptionId: subscription.id,
        invoiceNumber: "VEL-2026-002",
        status: InvoiceStatus.OPEN,
        amountCents: 180000,
        currency: "EUR",
        issuedAt: new Date("2026-03-01T00:00:00.000Z"),
        dueAt: new Date("2026-03-20T00:00:00.000Z"),
        hostedInvoiceUrl: "https://billing.velnoriweb.com/mock/VEL-2026-002",
        invoicePdfUrl: "/logo.png"
      }
    ]
  });

  await prisma.auditLog.createMany({
    data: [
      {
        action: "seed",
        entityType: "system",
        description: "Initial premium demo content generated."
      },
      {
        action: "publish",
        entityType: "service",
        description: "Seeded core catalog services."
      },
      {
        action: "portal_seed",
        entityType: "project",
        entityId: clientProject.id,
        description: "Seeded example client portal project."
      }
    ]
  });

  if (passwordHash) {
    await prisma.user.create({
      data: {
        name: process.env.SEED_ADMIN_NAME?.trim() || "Administrador",
        email: process.env.SEED_ADMIN_EMAIL?.trim() || "admin@example.com",
        passwordHash,
        passwordUpdatedAt: new Date(),
        role: UserRole.ADMIN
      }
    });
  } else {
    console.warn(
      "Skipping seeded admin creation because SEED_ADMIN_PASSWORD is not configured."
    );
  }

  if (!clientPasswordHash) {
    console.warn(
      "Seeded client user created without local password because SEED_CLIENT_PASSWORD is not configured."
    );
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
