type ServiceMeta = {
  typeLabel: string;
  supportLabel: string;
  objectiveLabel: string;
};

const serviceMetaBySlug: Record<string, ServiceMeta> = {
  "web-corporativa-premium": {
    typeLabel: "Web corporativa",
    supportLabel: "Diseño + desarrollo",
    objectiveLabel: "Presentación clara del negocio"
  },
  "landing-page-captacion": {
    typeLabel: "Landing de captación",
    supportLabel: "Conversión enfocada",
    objectiveLabel: "Captar contactos o reservas"
  },
  "portfolio-visual": {
    typeLabel: "Portfolio visual",
    supportLabel: "Narrativa + imagen",
    objectiveLabel: "Mostrar trabajos con criterio"
  },
  "ecommerce-visual": {
    typeLabel: "E-commerce visual",
    supportLabel: "Catálogo + venta",
    objectiveLabel: "Vender con imagen sólida"
  },
  "web-para-eventos": {
    typeLabel: "Web para eventos",
    supportLabel: "Agenda + registro",
    objectiveLabel: "Promocionar y organizar"
  },
  "web-para-restaurantes": {
    typeLabel: "Web para restaurante",
    supportLabel: "Carta + reservas",
    objectiveLabel: "Transmitir experiencia y convertir"
  },
  "web-para-interiorismo": {
    typeLabel: "Web para interiorismo",
    supportLabel: "Portfolio + proceso",
    objectiveLabel: "Elevar percepción de marca"
  },
  "web-para-marca-personal": {
    typeLabel: "Web para marca personal",
    supportLabel: "Autoridad + captación",
    objectiveLabel: "Posicionarte y generar demanda"
  },
  "rediseno-web-premium": {
    typeLabel: "Rediseño web",
    supportLabel: "Replanteamiento completo",
    objectiveLabel: "Actualizar imagen y rendimiento"
  },
  "mantenimiento-evolucion-web": {
    typeLabel: "Mantenimiento web",
    supportLabel: "Soporte + mejora continua",
    objectiveLabel: "Mantener la web activa y cuidada"
  }
};

const categoryFallbacks: Record<string, ServiceMeta> = {
  "Brand & Commerce": {
    typeLabel: "Web comercial",
    supportLabel: "Diseño + desarrollo",
    objectiveLabel: "Presentación y captación"
  },
  "Editorial & Portfolio": {
    typeLabel: "Web visual",
    supportLabel: "Narrativa + contenido",
    objectiveLabel: "Mostrar trabajo con claridad"
  },
  "Vertical Solutions": {
    typeLabel: "Web por sector",
    supportLabel: "Estructura especializada",
    objectiveLabel: "Encajar con un negocio concreto"
  }
};

export function getServiceMeta(slug: string, categoryName?: string | null): ServiceMeta {
  return (
    serviceMetaBySlug[slug] ??
    categoryFallbacks[categoryName ?? ""] ?? {
      typeLabel: "Servicio web",
      supportLabel: "Diseño + desarrollo",
      objectiveLabel: "Presencia digital clara"
    }
  );
}
