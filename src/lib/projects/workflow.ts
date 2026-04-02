import {
  ProjectStatus,
  ProjectUpdateType,
  ProjectWorkflowPhase
} from "@prisma/client";

export const projectWorkflowPhaseOrder: ProjectWorkflowPhase[] = [
  ProjectWorkflowPhase.INTAKE,
  ProjectWorkflowPhase.PREPARATION,
  ProjectWorkflowPhase.BUILD_IN_PROGRESS,
  ProjectWorkflowPhase.FIRST_DEMO_READY,
  ProjectWorkflowPhase.CLIENT_FEEDBACK,
  ProjectWorkflowPhase.APPLYING_CHANGES,
  ProjectWorkflowPhase.FINAL_DELIVERY,
  ProjectWorkflowPhase.LIVE_MAINTENANCE
];

export const projectWorkflowPhaseMeta: Record<
  ProjectWorkflowPhase,
  {
    index: number;
    adminLabel: string;
    adminDescription: string;
    projectStatus: ProjectStatus;
    progressPercent: number;
    currentPhaseLabel: string;
    nextStep: string;
    clientTitle: string;
    clientDescription: string;
    updateTitle: string;
    updateMessage: string;
    defaultUpdateType: ProjectUpdateType;
  }
> = {
  [ProjectWorkflowPhase.INTAKE]: {
    index: 0,
    adminLabel: "Fase 0 · Alta de proyecto",
    adminDescription: "Proyecto dado de alta y pendiente de organizar briefing, demo y workspace.",
    projectStatus: ProjectStatus.PENDING_BRIEFING,
    progressPercent: 5,
    currentPhaseLabel: "Alta de proyecto",
    nextStep: "Preparar briefing, demo base y carpeta de trabajo.",
    clientTitle: "Proyecto preparado",
    clientDescription:
      "Estamos preparando la base del proyecto y organizando los primeros materiales.",
    updateTitle: "Proyecto preparado",
    updateMessage:
      "Tu proyecto ya está dado de alta y estamos organizando la base para empezar.",
    defaultUpdateType: ProjectUpdateType.PHASE_TRANSITION
  },
  [ProjectWorkflowPhase.PREPARATION]: {
    index: 1,
    adminLabel: "Fase 1 · Preparación",
    adminDescription: "Se está ordenando estructura, briefing operativo y demo de referencia.",
    projectStatus: ProjectStatus.BRIEFING_RECEIVED,
    progressPercent: 12,
    currentPhaseLabel: "Preparación",
    nextStep: "Definir estructura, materiales y demo base del proyecto.",
    clientTitle: "Preparando tu proyecto",
    clientDescription:
      "Estamos ordenando estructura, contenidos base y recursos para arrancar con claridad.",
    updateTitle: "Preparación en marcha",
    updateMessage:
      "Estamos preparando la estructura del proyecto, los materiales base y la referencia inicial.",
    defaultUpdateType: ProjectUpdateType.PHASE_TRANSITION
  },
  [ProjectWorkflowPhase.BUILD_IN_PROGRESS]: {
    index: 2,
    adminLabel: "Fase 2 · Creando web",
    adminDescription: "La web ya está en construcción y el workspace operativo queda activo.",
    projectStatus: ProjectStatus.IN_DEVELOPMENT,
    progressPercent: 35,
    currentPhaseLabel: "Creando web",
    nextStep: "Construir la primera versión funcional y preparar la demo inicial.",
    clientTitle: "Tu web está en desarrollo",
    clientDescription:
      "Estamos construyendo la primera fase y conectando las piezas principales del proyecto.",
    updateTitle: "Desarrollo iniciado",
    updateMessage:
      "Hemos empezado la construcción de tu web y ya estamos trabajando sobre la primera fase.",
    defaultUpdateType: ProjectUpdateType.DEVELOPMENT_STARTED
  },
  [ProjectWorkflowPhase.FIRST_DEMO_READY]: {
    index: 3,
    adminLabel: "Fase 3 · Primera demo publicada",
    adminDescription: "La primera demo o entrega funcional ya está lista para compartirse.",
    projectStatus: ProjectStatus.CLIENT_REVIEW,
    progressPercent: 55,
    currentPhaseLabel: "Primera demo publicada",
    nextStep: "Compartir la primera demo y recoger feedback del cliente.",
    clientTitle: "Primera demo disponible",
    clientDescription:
      "Ya puedes revisar la primera propuesta y trasladarnos feedback sobre esta versión.",
    updateTitle: "Primera fase disponible para revisión",
    updateMessage:
      "La primera demo del proyecto ya está preparada para que puedas revisarla con calma.",
    defaultUpdateType: ProjectUpdateType.PHASE_TRANSITION
  },
  [ProjectWorkflowPhase.CLIENT_FEEDBACK]: {
    index: 4,
    adminLabel: "Fase 4 · Revisión cliente",
    adminDescription: "El proyecto queda en revisión del cliente o pendiente de validación.",
    projectStatus: ProjectStatus.CLIENT_REVIEW,
    progressPercent: 65,
    currentPhaseLabel: "Revisión cliente",
    nextStep: "Esperar validación o comentarios sobre la demo compartida.",
    clientTitle: "Pendiente de validación del cliente",
    clientDescription:
      "Estamos pendientes de tu validación o de los comentarios sobre la última versión compartida.",
    updateTitle: "Pendiente de validación del cliente",
    updateMessage:
      "El proyecto está ahora mismo en revisión para recoger tu validación o próximos ajustes.",
    defaultUpdateType: ProjectUpdateType.PHASE_TRANSITION
  },
  [ProjectWorkflowPhase.APPLYING_CHANGES]: {
    index: 5,
    adminLabel: "Fase 5 · Cambios",
    adminDescription: "Se están aplicando cambios después de la revisión del cliente.",
    projectStatus: ProjectStatus.CHANGES_REQUESTED,
    progressPercent: 78,
    currentPhaseLabel: "Aplicando cambios",
    nextStep: "Integrar los ajustes acordados y preparar el cierre final.",
    clientTitle: "Revisando cambios solicitados",
    clientDescription:
      "Estamos aplicando los ajustes acordados sobre la última revisión del proyecto.",
    updateTitle: "Cambios en curso",
    updateMessage:
      "Estamos incorporando los cambios acordados para dejar lista la versión final.",
    defaultUpdateType: ProjectUpdateType.PHASE_TRANSITION
  },
  [ProjectWorkflowPhase.FINAL_DELIVERY]: {
    index: 6,
    adminLabel: "Fase 6 · Entrega final",
    adminDescription: "La versión final queda cerrada para entrega o publicación.",
    projectStatus: ProjectStatus.READY_TO_PUBLISH,
    progressPercent: 92,
    currentPhaseLabel: "Entrega final",
    nextStep: "Revisar la versión final y preparar publicación o traspaso.",
    clientTitle: "Entrega final completada",
    clientDescription:
      "La versión final está preparada para entrega, validación final o publicación.",
    updateTitle: "Entrega final preparada",
    updateMessage:
      "La versión final del proyecto ya está preparada para entrega o publicación.",
    defaultUpdateType: ProjectUpdateType.PHASE_TRANSITION
  },
  [ProjectWorkflowPhase.LIVE_MAINTENANCE]: {
    index: 7,
    adminLabel: "Fase 7 · Publicado / mantenimiento",
    adminDescription: "Proyecto publicado y, si aplica, en mantenimiento activo.",
    projectStatus: ProjectStatus.MAINTENANCE_ACTIVE,
    progressPercent: 100,
    currentPhaseLabel: "Publicado / mantenimiento",
    nextStep: "Mantener la web estable y registrar mejoras o soporte posterior.",
    clientTitle: "Proyecto publicado",
    clientDescription:
      "El proyecto está publicado y queda en seguimiento activo para soporte o mejoras.",
    updateTitle: "Proyecto publicado",
    updateMessage:
      "La web ya está publicada y el proyecto entra en seguimiento activo.",
    defaultUpdateType: ProjectUpdateType.PHASE_TRANSITION
  }
};

export function getProjectWorkflowPhaseMeta(phase: ProjectWorkflowPhase) {
  return projectWorkflowPhaseMeta[phase];
}

export function getProjectWorkflowPhaseIndex(phase: ProjectWorkflowPhase) {
  return getProjectWorkflowPhaseMeta(phase).index;
}

export function isProjectWorkflowPhaseAtLeast(
  phase: ProjectWorkflowPhase,
  target: ProjectWorkflowPhase
) {
  return getProjectWorkflowPhaseIndex(phase) >= getProjectWorkflowPhaseIndex(target);
}

export function buildProjectWorkflowSnapshot(phase: ProjectWorkflowPhase) {
  const meta = getProjectWorkflowPhaseMeta(phase);

  return {
    workflowPhase: phase,
    status: meta.projectStatus,
    progress: meta.progressPercent,
    currentPhase: meta.currentPhaseLabel,
    nextStep: meta.nextStep,
    clientStatusTitle: meta.clientTitle,
    clientStatusDescription: meta.clientDescription
  };
}

export function buildProjectWorkflowUpdateContent(phase: ProjectWorkflowPhase) {
  const meta = getProjectWorkflowPhaseMeta(phase);

  return {
    title: meta.updateTitle,
    message: meta.updateMessage,
    updateType: meta.defaultUpdateType,
    workflowPhaseSnapshot: phase,
    progressSnapshot: meta.progressPercent,
    visibleToClient: true
  };
}
