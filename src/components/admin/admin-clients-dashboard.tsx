"use client";

import { useMemo, useState } from "react";

import { AdminClientsWorkspace } from "@/components/admin/admin-clients-workspace";
import { AdminProjectCreateForm } from "@/components/admin/admin-project-create-form";
import { AppSection } from "@/components/ui/workspace";
import type {
  AdminClientWorkspaceClient
} from "@/lib/admin/client-workspace";
import type { PortalActionState } from "@/lib/portal/action-state";
import type {
  AdminClientIntakeGroup,
  AdminPortalClient
} from "@/lib/portal/types";

export function AdminClientsDashboard({
  availableDemos,
  clients,
  intakeGroups,
  portalClients,
  workspaceRoot,
  saveClientAction,
  savePhaseDefinitionAction,
  sendPhaseProposalAction,
  sendInviteAction,
  confirmPaymentAction,
  activatePhaseAction,
  updateQuoteAction,
  createProjectAction
}: {
  availableDemos: Array<{ id: string; businessName: string; href: string; sector: string; slug: string }>;
  clients: AdminClientWorkspaceClient[];
  intakeGroups: AdminClientIntakeGroup[];
  portalClients: AdminPortalClient[];
  workspaceRoot: string;
  saveClientAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  savePhaseDefinitionAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  sendPhaseProposalAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  sendInviteAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  confirmPaymentAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  activatePhaseAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  updateQuoteAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  createProjectAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const [selectedClientEmail, setSelectedClientEmail] = useState(clients[0]?.email ?? "");

  const selectedPortalClient = useMemo(
    () => clients.find((client) => client.email === selectedClientEmail) ?? null,
    [clients, selectedClientEmail]
  );

  return (
    <div className="grid gap-6">
      <AdminClientsWorkspace
        activatePhaseAction={activatePhaseAction}
        clients={clients}
        confirmPaymentAction={confirmPaymentAction}
        onClientSelectionChange={(client) => setSelectedClientEmail(client.email)}
        saveClientAction={saveClientAction}
        savePhaseDefinitionAction={savePhaseDefinitionAction}
        sendPhaseProposalAction={sendPhaseProposalAction}
        sendInviteAction={sendInviteAction}
        updateQuoteAction={updateQuoteAction}
      />

      <AppSection
        description={
          selectedPortalClient
            ? `Alta vinculada al cliente seleccionado: ${selectedPortalClient.name}. Solo verás sus solicitudes y proyectos detectados.`
            : "Usa este bloque cuando un presupuesto o una contratación ya deban pasar a proyecto operativo con fases, pagos y portal cliente."
        }
        eyebrow="Alta de proyecto"
        title="Convertir solicitud en proyecto"
      >
        <AdminProjectCreateForm
          action={createProjectAction}
          availableDemos={availableDemos}
          clients={portalClients}
          forcedClientEmail={selectedClientEmail}
          intakeGroups={intakeGroups}
          workspaceRoot={workspaceRoot}
        />
      </AppSection>
    </div>
  );
}
