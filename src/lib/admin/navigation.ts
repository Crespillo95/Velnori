export type AdminNavigationItem = {
  href: string;
  label: string;
  shortLabel?: string;
  description: string;
  icon: string;
  keywords?: string[];
};

export type AdminNavigationGroup = {
  id: string;
  label: string;
  items: AdminNavigationItem[];
};

export const adminNavigationGroups: AdminNavigationGroup[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        href: "/admin",
        label: "Dashboard",
        description: "Visión general del backoffice y accesos rápidos.",
        icon: "layout-dashboard",
        keywords: ["inicio", "resumen", "overview"]
      }
    ]
  },
  {
    id: "commercial",
    label: "Contenido comercial",
    items: [
      {
        href: "/admin/contratar",
        label: "Contratar",
        description: "Flujo comercial y contenidos de contratación.",
        icon: "file-signature"
      },
      {
        href: "/admin/services",
        label: "Servicios",
        description: "Oferta de servicios y fichas comerciales.",
        icon: "briefcase-business"
      },
      {
        href: "/admin/categories",
        label: "Categorías",
        description: "Taxonomía de servicios y agrupaciones.",
        icon: "folders"
      },
      {
        href: "/admin/faqs",
        label: "FAQs",
        description: "Preguntas frecuentes y objeciones.",
        icon: "message-circle-question"
      }
    ]
  },
  {
    id: "catalog",
    label: "Catálogo y demos",
    items: [
      {
        href: "/admin/catalogo",
        label: "Catálogo sectores",
        shortLabel: "Catálogo",
        description: "Sectores, modelos y estructura de catálogo.",
        icon: "gallery-vertical-end"
      },
      {
        href: "/admin/demos",
        label: "Demos",
        description: "Demos publicadas y asignaciones.",
        icon: "monitor-play"
      },
      {
        href: "/admin/seo",
        label: "SEO",
        description: "Metadatos, indexación y control SEO.",
        icon: "search-code"
      }
    ]
  },
  {
    id: "crm",
    label: "CRM / negocio",
    items: [
      {
        href: "/admin/leads",
        label: "Leads",
        description: "Pipeline comercial y captación.",
        icon: "radar"
      },
      {
        href: "/admin/clients",
        label: "Clientes",
        description: "Clientes, proyectos, presupuestos y acceso portal.",
        icon: "building-2"
      },
      {
        href: "/admin/messages",
        label: "Mensajes",
        description: "Mensajes entrantes desde formularios.",
        icon: "inbox"
      },
      {
        href: "/admin/quotes",
        label: "Presupuestos",
        description: "Solicitudes comerciales y seguimiento.",
        icon: "receipt-text"
      },
      {
        href: "/admin/payments",
        label: "Pagos",
        description: "Cobros Stripe, estados, reenvios y control por fases.",
        icon: "credit-card"
      },
      {
        href: "/admin/meetings",
        label: "Reuniones",
        description: "Reservas y coordinación de reuniones.",
        icon: "calendar-days"
      },
      {
        href: "/admin/files",
        label: "Archivos",
        description: "Activos y documentos cargados.",
        icon: "folder-open"
      }
    ]
  },
  {
    id: "system",
    label: "Sistema",
    items: [
      {
        href: "/admin/users",
        label: "Usuarios",
        description: "Gestión de cuentas, acceso y relación con clientes.",
        icon: "users-round"
      },
      {
        href: "/admin/settings",
        label: "Ajustes",
        description: "Configuración general del sistema.",
        icon: "settings-2"
      },
      {
        href: "/admin/audit",
        label: "Auditoría",
        description: "Registro de acciones relevantes.",
        icon: "shield-check"
      }
    ]
  }
];

export const adminNavigationItems = adminNavigationGroups.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    groupId: group.id,
    groupLabel: group.label
  }))
);

export function isAdminRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getAdminNavigationMatch(pathname: string) {
  return (
    adminNavigationItems.find((item) => isAdminRouteActive(pathname, item.href)) ??
    adminNavigationItems.find((item) => item.href === "/admin") ??
    null
  );
}
