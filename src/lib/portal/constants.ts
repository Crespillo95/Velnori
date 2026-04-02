import {
  InvoiceStatus,
  ProjectFileType,
  ProjectStatus,
  SubscriptionStatus
} from "@prisma/client";

export const projectStatusMeta: Record<
  ProjectStatus,
  {
    label: string;
    description: string;
    badgeClassName: string;
    progressClassName: string;
  }
> = {
  [ProjectStatus.PENDING_APPROVAL]: {
    label: "Pendiente de aprobación",
    description: "Nuevo proyecto registrado y a la espera de revisión administrativa antes de activar fases.",
    badgeClassName: "border-amber-200 bg-amber-100 text-amber-700",
    progressClassName: "from-amber-400 to-orange-500"
  },
  [ProjectStatus.APPROVED]: {
    label: "Aprobado",
    description: "Proyecto aprobado por administración y listo para entrar en el flujo operativo.",
    badgeClassName: "border-sky-200 bg-sky-100 text-sky-700",
    progressClassName: "from-sky-500 to-cyan-500"
  },
  [ProjectStatus.PENDING_BRIEFING]: {
    label: "Pendiente de briefing",
    description: "Esperando la informacion inicial para arrancar el proyecto.",
    badgeClassName: "border-slate-200 bg-slate-100 text-slate-700",
    progressClassName: "from-slate-400 to-slate-500"
  },
  [ProjectStatus.BRIEFING_RECEIVED]: {
    label: "Briefing recibido",
    description: "Ya tenemos la base del proyecto y estamos ordenando prioridades.",
    badgeClassName: "border-sky-200 bg-sky-100 text-sky-700",
    progressClassName: "from-sky-500 to-cyan-500"
  },
  [ProjectStatus.IN_DESIGN]: {
    label: "En diseno",
    description: "Trabajando direccion visual, estructura y primeras decisiones de interfaz.",
    badgeClassName: "border-indigo-200 bg-indigo-100 text-indigo-700",
    progressClassName: "from-indigo-500 to-violet-500"
  },
  [ProjectStatus.IN_DEVELOPMENT]: {
    label: "En desarrollo",
    description: "Construyendo la web y conectando las piezas funcionales.",
    badgeClassName: "border-cyan-200 bg-cyan-100 text-cyan-700",
    progressClassName: "from-cyan-500 to-teal-500"
  },
  [ProjectStatus.INTERNAL_REVIEW]: {
    label: "En revision interna",
    description: "Revisando contenido, calidad visual, responsive y detalles tecnicos.",
    badgeClassName: "border-amber-200 bg-amber-100 text-amber-700",
    progressClassName: "from-amber-400 to-orange-500"
  },
  [ProjectStatus.CLIENT_REVIEW]: {
    label: "En revision del cliente",
    description: "Esperando feedback o aprobacion sobre la version compartida.",
    badgeClassName: "border-fuchsia-200 bg-fuchsia-100 text-fuchsia-700",
    progressClassName: "from-fuchsia-500 to-pink-500"
  },
  [ProjectStatus.CHANGES_REQUESTED]: {
    label: "Cambios solicitados",
    description: "Integrando ajustes y refinando los ultimos detalles acordados.",
    badgeClassName: "border-rose-200 bg-rose-100 text-rose-700",
    progressClassName: "from-rose-500 to-red-500"
  },
  [ProjectStatus.READY_TO_PUBLISH]: {
    label: "Lista para publicar",
    description: "La web esta lista para lanzamiento o esperando tu visto bueno final.",
    badgeClassName: "border-emerald-200 bg-emerald-100 text-emerald-700",
    progressClassName: "from-emerald-500 to-green-500"
  },
  [ProjectStatus.PUBLISHED]: {
    label: "Publicada",
    description: "Proyecto lanzado y disponible en produccion.",
    badgeClassName: "border-green-200 bg-green-100 text-green-700",
    progressClassName: "from-green-500 to-lime-500"
  },
  [ProjectStatus.MAINTENANCE_ACTIVE]: {
    label: "Mantenimiento activo",
    description: "Sitio activo con seguimiento, soporte y mejoras continuas.",
    badgeClassName: "border-teal-200 bg-teal-100 text-teal-700",
    progressClassName: "from-teal-500 to-emerald-500"
  }
};

export const subscriptionStatusMeta: Record<
  SubscriptionStatus,
  { label: string; className: string }
> = {
  [SubscriptionStatus.INACTIVE]: {
    label: "Inactiva",
    className: "border-slate-200 bg-slate-100 text-slate-700"
  },
  [SubscriptionStatus.TRIALING]: {
    label: "Prueba activa",
    className: "border-sky-200 bg-sky-100 text-sky-700"
  },
  [SubscriptionStatus.ACTIVE]: {
    label: "Activa",
    className: "border-emerald-200 bg-emerald-100 text-emerald-700"
  },
  [SubscriptionStatus.PAST_DUE]: {
    label: "Pago pendiente",
    className: "border-amber-200 bg-amber-100 text-amber-700"
  },
  [SubscriptionStatus.CANCELED]: {
    label: "Cancelada",
    className: "border-rose-200 bg-rose-100 text-rose-700"
  },
  [SubscriptionStatus.PAUSED]: {
    label: "Pausada",
    className: "border-violet-200 bg-violet-100 text-violet-700"
  }
};

export const invoiceStatusMeta: Record<InvoiceStatus, { label: string; className: string }> = {
  [InvoiceStatus.DRAFT]: {
    label: "Borrador",
    className: "border-slate-200 bg-slate-100 text-slate-700"
  },
  [InvoiceStatus.OPEN]: {
    label: "Abierta",
    className: "border-amber-200 bg-amber-100 text-amber-700"
  },
  [InvoiceStatus.PAID]: {
    label: "Pagada",
    className: "border-emerald-200 bg-emerald-100 text-emerald-700"
  },
  [InvoiceStatus.VOID]: {
    label: "Anulada",
    className: "border-zinc-200 bg-zinc-100 text-zinc-700"
  },
  [InvoiceStatus.UNCOLLECTIBLE]: {
    label: "Incobrable",
    className: "border-rose-200 bg-rose-100 text-rose-700"
  }
};

export const projectFileTypeLabels: Record<ProjectFileType, string> = {
  [ProjectFileType.DELIVERABLE]: "Entregable",
  [ProjectFileType.DOCUMENT]: "Documento",
  [ProjectFileType.ASSET]: "Recurso",
  [ProjectFileType.CONTRACT]: "Contrato",
  [ProjectFileType.OTHER]: "Archivo"
};

export function getProjectStatusMeta(status: ProjectStatus) {
  return projectStatusMeta[status];
}

export function getSubscriptionStatusMeta(status: SubscriptionStatus) {
  return subscriptionStatusMeta[status];
}

export function getInvoiceStatusMeta(status: InvoiceStatus) {
  return invoiceStatusMeta[status];
}
