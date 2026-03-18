import { resolveCatalogSectorSlug } from "@/lib/seo/catalog-taxonomy";

type CatalogSectorSource = {
  slug: string;
  name: string;
  description: string;
  shortDescription?: string | null;
};

export type CatalogSectorCommercialProfile = {
  eyebrow: string;
  commercialAngle: string;
  narrative: string;
  pillars: string[];
  proof: string;
  whyServed: string;
  fitBusiness: string;
  value: string;
  nextStep: string;
  cardFit: string;
  cardValue: string;
  storyTitle: string;
  storyPoints: string[];
  storyClosing: string;
};

const sectorProfileMap: Record<string, Partial<CatalogSectorCommercialProfile>> = {
  restaurantes: {
    eyebrow: "Hospitality editorial",
    commercialAngle: "Ambiente, reservas directas y una carta que eleva la percepción antes de la visita.",
    narrative: "El showroom del sector tiene que vender experiencia, no solo enseñar platos o una dirección.",
    pillars: ["Ambiente visual", "Reservas directas", "Carta premium"],
    proof: "Pensado para hospitality con ticket medio/alto y necesidad de marca.",
    whyServed:
      "Porque en restauracion la decision empieza antes de entrar: la web tiene que vender atmosfera, nivel de propuesta y facilidad para reservar.",
    fitBusiness:
      "Restaurantes, barras, espacios gastronomicos y conceptos hospitality que compiten por experiencia, no solo por precio o ubicacion.",
    value:
      "Una web bien planteada ayuda a elevar percepcion, ordenar carta y reservas, y filtrar mejor el tipo de cliente que llega.",
    nextStep:
      "Empieza por el modelo cuyo tono se acerque mas a tu local, abre una demo y, si encaja, pasa a propuesta para adaptar el enfoque a tu marca.",
    cardFit: "Restaurantes y conceptos hospitality que venden ambiente ademas de servicio.",
    cardValue: "Atmosfera, carta y reserva mejor alineadas con una conversion mas clara.",
    storyTitle: "En hospitality, la web tiene que vender una experiencia antes de vender una mesa.",
    storyPoints: [
      "La imagen tiene que trasladar atmosfera y nivel de propuesta.",
      "La informacion operativa debe ser rapida: reservas, horarios, carta y ubicacion.",
      "El recorrido visual tiene que sostener deseo y facilitar accion directa."
    ],
    storyClosing:
      "Por eso los modelos del sector equilibran impacto sensorial, claridad de reservas y presentacion editorial."
  },
  "clinicas-dentales": {
    eyebrow: "Clinical trust",
    commercialAngle: "Confianza inmediata, tratamientos claros y una primera cita que reduzca friccion.",
    narrative: "La pagina tiene que ordenar informacion clinica sin parecer una web sanitaria generica.",
    pillars: ["Tratamientos claros", "Equipo visible", "Primera visita"],
    proof: "Estructurado para clinicas que compiten por credibilidad y captacion local.",
    whyServed:
      "Porque el paciente decide con mucha sensibilidad a la confianza: la web debe reducir friccion y elevar seguridad desde la primera pantalla.",
    fitBusiness:
      "Clinicas dentales y negocios de salud privada que necesitan autoridad, orden y una captacion local mas cuidada.",
    value:
      "Una web de este tipo clarifica tratamientos, humaniza al equipo y acerca la primera cita sin parecer un directorio frio.",
    nextStep:
      "Revisa el modelo que mejor refleje tu tono clinico, abre la demo correspondiente y, si ves encaje, pide propuesta con tu caso concreto.",
    cardFit: "Clinicas que compiten por confianza, claridad y primera visita.",
    cardValue: "Mas credibilidad, mejor lectura de tratamientos y una cita inicial menos fria.",
    storyTitle: "En clinica dental, la primera impresion tiene que reducir friccion y elevar confianza.",
    storyPoints: [
      "Tratamientos claros y jerarquizados para evitar confusion.",
      "Equipo y entorno con presencia humana, no look sanitario generico.",
      "CTA de cita y contacto integrados con mas calma y menos ruido visual."
    ],
    storyClosing:
      "La estructura del sector esta pensada para combinar limpieza clinica, autoridad y conversion local."
  },
  electricistas: {
    eyebrow: "Local conversion",
    commercialAngle: "Urgencias, cobertura y CTA rapidos para convertir sin ruido ni vueltas innecesarias.",
    narrative: "La arquitectura tiene que priorizar accion rapida, pero con una ejecucion mas seria que la media del sector.",
    pillars: ["Urgencias", "Cobertura local", "Respuesta rapida"],
    proof: "Orientado a servicios tecnicos donde manda la conversion inmediata.",
    whyServed:
      "Porque en servicios tecnicos la web compite contra paginas improvisadas: una ejecucion mas seria mejora respuesta y percepcion al mismo tiempo.",
    fitBusiness:
      "Electricistas y servicios de asistencia local que necesitan captacion rapida, cobertura clara y una imagen mas profesional.",
    value:
      "La web ordena servicios, zonas y urgencias para convertir rapido sin renunciar a una presencia mas solida.",
    nextStep:
      "Si un modelo te ayuda a imaginar mejor la estructura, abre la demo; si ya tienes claro el caso, pasa directamente a propuesta.",
    cardFit: "Servicios tecnicos y locales que necesitan conversion rapida y credibilidad.",
    cardValue: "Cobertura, urgencias y CTA visibles sin parecer una web descuidada.",
    storyTitle: "En servicios tecnicos, la web tiene que convertir rapido sin parecer improvisada.",
    storyPoints: [
      "Cobertura, servicios y urgencias deben leerse en segundos.",
      "La confianza visual importa porque el sector suele competir con webs descuidadas.",
      "Los CTA tienen que estar cerca de la decision, no escondidos al final."
    ],
    storyClosing:
      "La seleccion del sector prioriza respuesta inmediata, claridad y sensacion profesional."
  },
  "despachos-de-abogados": {
    eyebrow: "Professional authority",
    commercialAngle: "Areas de practica, reputacion y una consulta inicial con peso institucional.",
    narrative: "La sobriedad visual no puede convertirse en una web fria o anticuada; tiene que proyectar solvencia.",
    pillars: ["Especialidades", "Reputacion", "Consulta premium"],
    proof: "Disenado para despachos que necesitan autoridad sin look corporativo viejo.",
    whyServed:
      "Porque en legal la web tiene que sostener autoridad, orden y confianza antes de cualquier consulta o reunion.",
    fitBusiness:
      "Despachos, abogados boutique y firmas que necesitan una presencia institucional mas actual sin perder seriedad.",
    value:
      "La web clarifica especialidades, refuerza posicionamiento y lleva la consulta inicial hacia un contacto mejor cualificado.",
    nextStep:
      "Explora los modelos mas alineados con tu nivel de despacho y, si una demo ya refleja el tono correcto, pasa a propuesta.",
    cardFit: "Despachos que necesitan autoridad clara sin apariencia corporativa vieja.",
    cardValue: "Especialidades, posicionamiento y consulta inicial con mas peso institucional.",
    storyTitle: "En servicios legales, la web tiene que sostener autoridad sin volverse fria ni distante.",
    storyPoints: [
      "Las areas de practica deben leerse con claridad y jerarquia.",
      "La confianza institucional tiene que sentirse actual, no anclada en una estetica anticuada.",
      "La consulta inicial debe verse como siguiente paso serio, no como un formulario cualquiera."
    ],
    storyClosing:
      "La seleccion del sector combina sobriedad, reputacion y una salida comercial mas clara hacia consulta o propuesta."
  },
  barberias: {
    eyebrow: "Hair / grooming booking",
    commercialAngle:
      "Imagen mas cuidada, servicios mas claros y una reserva de cita integrada para salones premium y barberias con posicionamiento mas alto.",
    narrative:
      "El showroom del sector tiene que vender resultado visual, experiencia de salon o grooming y accion directa sin parecer una ficha basica.",
    pillars: ["Resultado visible", "Servicios claros", "Reserva directa"],
    proof:
      "Pensado para negocios de cabello, color o grooming que compiten por imagen, repeticion y mayor valor percibido.",
    whyServed:
      "Porque estos negocios venden transformacion visible y experiencia: la web debe elevar imagen y reservar sin friccion.",
    fitBusiness:
      "Salones, barberias y conceptos de grooming que quieren posicionarse mejor y convertir reserva con mas criterio visual.",
    value:
      "Una web asi mejora la percepcion del servicio, ordena tratamientos y acerca la reserva sin esconder la marca.",
    nextStep:
      "Mira el modelo que mejor represente tu tono de salon o barberia; si la demo te acerca al resultado buscado, pasa a propuesta o llamada.",
    cardFit: "Salones y barberias que viven de imagen, repeticion y reserva directa.",
    cardValue: "Mas valor percibido, servicios claros y una reserva mas natural.",
    storyTitle:
      "En peluqueria premium, la web tiene que vender imagen, confianza y facilidad para reservar tanto para salon como para barberia.",
    storyPoints: [
      "El resultado visual importa, pero no puede esconder servicios ni CTA.",
      "La transformacion o el nivel de grooming tienen que verse claros para elevar valor percibido.",
      "La reserva debe sentirse natural, no escondida al final de la pagina."
    ],
    storyClosing:
      "Por eso la seleccion del sector combina look editorial, servicios claros y una conversion de cita mas directa para conceptos de salon y grooming."
  },
  "interiorismo-arquitectura": {
    eyebrow: "Editorial portfolio",
    commercialAngle: "Portfolio protagonista, proceso curado y percepcion premium para estudios visuales.",
    narrative: "Aqui la web tiene que vender criterio, gusto y nivel de proyecto desde la primera pantalla.",
    pillars: ["Portfolio", "Proceso", "Briefing cualificado"],
    proof: "Pensado para estudios donde imagen y posicionamiento son inseparables.",
    whyServed:
      "Porque en interiorismo la web no solo enseña proyectos: tiene que vender criterio, proceso y nivel de encaje antes del briefing.",
    fitBusiness:
      "Estudios de interiorismo, arquitectura interior y direccion creativa que dependen mucho de posicionamiento visual.",
    value:
      "Una web editorial bien resuelta ayuda a cualificar mejor el tipo de cliente y a sostener un ticket mas alto.",
    nextStep:
      "Explora los modelos con mas peso visual, entra en una demo si la hay y usa la propuesta para adaptar el lenguaje a tu estudio.",
    cardFit: "Estudios visuales que necesitan posicionamiento, portfolio y briefing cualificado.",
    cardValue: "Mas criterio percibido y mejor filtro del tipo de proyecto que entra.",
    storyTitle: "En interiorismo, la web tiene que vender criterio antes de vender un portfolio.",
    storyPoints: [
      "Las imagenes deben sostener nivel visual sin volverse una galeria muda.",
      "El proceso tiene que aparecer como argumento comercial, no como decoracion.",
      "La salida correcta suele ser un briefing mas cualificado y un mejor encaje de proyecto."
    ],
    storyClosing:
      "La seleccion del sector esta construida para que portfolio, posicionamiento y captacion trabajen juntos."
  },
  "tiendas-online": {
    eyebrow: "Product commerce",
    commercialAngle: "Storytelling de producto, variantes claras y CTA de compra visibles sin caer en plantilla de tienda generica.",
    narrative:
      "El showroom del sector tiene que presentar un producto como marca, con hero fuerte, comparacion simple y recorrido directo a compra.",
    pillars: ["Producto protagonista", "Variantes", "Compra preparada"],
    proof: "Pensado para marcas DTC y e-commerce visual que compiten por percepcion, deseo y claridad de conversion.",
    whyServed:
      "Porque vender producto online exige algo mas que un catalogo plano: hace falta direccion de marca, claridad y accion bien colocada.",
    fitBusiness:
      "Marcas de producto, e-commerce visual y negocios DTC que necesitan vender con mas percepcion y menos plantilla.",
    value:
      "La web pone el producto en el centro, ordena variantes y reduce friccion entre deseo, comparacion y compra.",
    nextStep:
      "Empieza por el modelo que mas se acerque a tu marca; si la demo ya te muestra un camino claro, pasa a propuesta para bajar el caso real.",
    cardFit: "Marcas DTC y e-commerce que necesitan marca, claridad y conversion.",
    cardValue: "Producto protagonista, comparacion simple y compra mas clara.",
    storyTitle: "En producto / e-commerce, la web tiene que vender objeto, narrativa y compra sin separar marca y conversion.",
    storyPoints: [
      "El hero debe presentar el producto como centro de gravedad, no como una miniatura dentro de una rejilla.",
      "La comparacion entre variantes tiene que ser rapida para reducir friccion y mejorar decision.",
      "Las pruebas de confianza, FAQ y CTA tienen que aparecer durante el recorrido, no solo al final."
    ],
    storyClosing:
      "La seleccion del sector prioriza producto protagonista, direccion de arte fuerte y una transicion mas limpia hacia compra o presupuesto."
  },
  "gimnasios-fitness": {
    eyebrow: "Performance membership",
    commercialAngle: "Programas, comunidad y una captacion mas alta para clubes, estudios y gimnasios con propuesta clara.",
    narrative: "La web tiene que vender energia, metodo y conversion a prueba, membresia o contacto sin caer en la estetica de gimnasio generico.",
    pillars: ["Metodo visible", "Comunidad", "Captacion a prueba o alta"],
    proof: "Pensado para negocios fitness que quieren elevar marca y conversion en el mismo recorrido.",
    whyServed:
      "Porque en fitness la web tiene que combinar energia de marca con una lectura clara de programas, equipo y vias de alta.",
    fitBusiness:
      "Clubes fitness, estudios boutique y gimnasios que compiten por percepcion, metodo y captacion local.",
    value:
      "Una web de este tipo presenta mejor la propuesta, ordena membresias y filtra usuarios mas alineados con el negocio.",
    nextStep:
      "Revisa el modelo que mas se acerque a tu nivel de club o estudio; si la demo te ayuda a imaginar el resultado, pasa a propuesta.",
    cardFit: "Fitness y studios que viven de metodo, comunidad y altas mejor cualificadas.",
    cardValue: "Energia de marca, programas mas claros y una captacion mas ordenada.",
    storyTitle: "En fitness, la web tiene que vender metodo y energia sin convertirse en ruido visual.",
    storyPoints: [
      "La propuesta de entrenamiento debe entenderse rapido.",
      "La imagen tiene que sostener intensidad o aspiracion sin romper legibilidad.",
      "Las vias de prueba, alta o consulta tienen que aparecer como pasos naturales."
    ],
    storyClosing:
      "La seleccion del sector busca equilibrar marca, claridad operativa y conversion a prueba, membresia o contacto."
  },
  inmobiliarias: {
    eyebrow: "Property qualification",
    commercialAngle: "Producto inmobiliario, confianza comercial y un recorrido mas claro hacia visita, captacion o consulta.",
    narrative: "La web tiene que presentar activos y servicios con mas criterio visual y menos sensacion de portal generico.",
    pillars: ["Activos claros", "Confianza comercial", "Contacto cualificado"],
    proof: "Pensado para inmobiliarias que necesitan filtrar mejor interes y posicionarse por encima del portal basico.",
    whyServed:
      "Porque el sector necesita mezclar percepcion de confianza, claridad de activos y un contacto mejor cualificado.",
    fitBusiness:
      "Inmobiliarias, agencias boutique y negocios de propiedad que quieren salir del look de portal generico.",
    value:
      "Una web bien resuelta eleva marca, organiza inmuebles o servicios y mejora la calidad del primer contacto.",
    nextStep:
      "Explora los modelos que mejor encajen con tu posicionamiento; si una demo refleja el nivel adecuado, pasa a propuesta.",
    cardFit: "Inmobiliarias que necesitan confianza, producto claro y mejor cualificacion.",
    cardValue: "Mas marca, mejor lectura de activos y contacto mas util.",
    storyTitle: "En inmobiliaria, la web tiene que ordenar producto y confianza sin parecer un portal clonado.",
    storyPoints: [
      "Los activos deben leerse con claridad y jerarquia.",
      "La confianza comercial tiene que sentirse propia, no heredada del portal.",
      "El siguiente paso debe orientar a visita, consulta o captacion de manera mas cualificada."
    ],
    storyClosing:
      "La seleccion del sector combina presentacion de producto, posicionamiento y salida comercial mas clara."
  }
};

function buildDefaultProfile(source: CatalogSectorSource): CatalogSectorCommercialProfile {
  const lowerName = source.name.toLowerCase();
  const summary = source.shortDescription ?? source.description;

  return {
    eyebrow: "Sector showcase",
    commercialAngle: summary,
    narrative: `La seleccion para ${lowerName} se presenta como showroom comercial, no como una galeria sin salida.`,
    pillars: ["Posicionamiento", "Claridad", "Conversion"],
    proof: "Arquitectura pensada para combinar imagen, lectura comercial y siguiente paso claro.",
    whyServed: `Trabajamos ${lowerName} porque la web puede aclarar mucho mejor la oferta y la percepcion del negocio.`,
    fitBusiness: `Encaja con negocios de ${lowerName} que necesitan una presencia mas seria, mas clara y mejor conectada con captacion.`,
    value: `La web ayuda a explicar mejor la propuesta, reforzar la imagen y llevar al usuario hacia contacto, propuesta o reserva.`,
    nextStep: `Explora los modelos del sector, abre una demo si esta disponible y usa despues propuesta o llamada para bajar el caso real.`,
    cardFit: `Negocios de ${lowerName} que necesitan una web mas clara y mejor posicionada.`,
    cardValue: "Modelos, demos y una salida comercial mas util despues de explorar.",
    storyTitle: `La web para ${lowerName} tiene que resolver posicionamiento, claridad comercial y accion.`,
    storyPoints: [
      "El contenido debe ordenarse segun la decision real del cliente.",
      "La estructura visual tiene que reforzar la percepcion del servicio.",
      "Las demos sirven para mostrar como cambia la logica comercial segun el sector."
    ],
    storyClosing: "La seleccion del showroom esta construida para vender mejor, no solo para verse correcta."
  };
}

export function getCatalogSectorCommercialProfile(source: CatalogSectorSource): CatalogSectorCommercialProfile {
  const base = buildDefaultProfile(source);
  const override = sectorProfileMap[resolveCatalogSectorSlug(source.slug) ?? source.slug];

  if (!override) {
    return base;
  }

  return {
    ...base,
    ...override,
    pillars: override.pillars ?? base.pillars,
    storyPoints: override.storyPoints ?? base.storyPoints
  };
}
