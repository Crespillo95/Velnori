"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useState } from "react";
import { Copy, Mail, Phone } from "lucide-react";

import { AdminActionMenu, AdminActionMenuSection } from "@/components/admin/admin-action-menu";
import { AdminClientAccessInviteForm } from "@/components/admin/admin-client-access-invite-form";
import { AdminClientProfileForm } from "@/components/admin/admin-client-profile-form";
import { AdminProjectLifecyclePanel } from "@/components/admin/admin-project-lifecycle-panel";
import { AdminQuoteRequestUpdateForm } from "@/components/admin/admin-quote-request-update-form";
import { AdminUserDeleteForm } from "@/components/admin/admin-user-delete-form";
import { AdminUserResetForm } from "@/components/admin/admin-user-reset-form";
import { Button } from "@/components/ui/button";
import { AppSection, AppStat, AppEmptyState } from "@/components/ui/workspace";
import type { AdminClientWorkspaceClient, AdminClientWorkspaceRecord } from "@/lib/admin/client-workspace";
import type { PortalActionState } from "@/lib/portal/action-state";
import { getProjectStatusMeta } from "@/lib/portal/constants";
import { cn, formatDate } from "@/lib/utils";

function matchesClientSearch(client: AdminClientWorkspaceClient, query: string) {
  if (!query) return true;

  return [client.name, client.email, client.companyName ?? "", client.phone ?? ""]
    .join(" ")
    .toLowerCase()
    .includes(query);
}

function getClientProjectsCount(client: AdminClientWorkspaceClient) {
  return client.records.filter((record) => record.kind === "MANAGED_PROJECT").length;
}

function getClientQuotesCount(client: AdminClientWorkspaceClient) {
  return client.records.filter((record) => record.kind === "QUOTE_REQUEST").length;
}

function getClientAttentionState(client: AdminClientWorkspaceClient) {
  if (!client.userId) {
    return { label: "Sin usuario", className: "border-amber-200 bg-amber-50 text-amber-700" };
  }

  switch (client.portalAccess.status) {
    case "ACTIVATED":
      return { label: "Acceso activo", className: "border-emerald-200 bg-emerald-50 text-emerald-700" };
    case "INVITATION_SENT":
      return { label: "Invitación enviada", className: "border-sky-200 bg-sky-50 text-sky-700" };
    case "INVITATION_EXPIRED":
      return { label: "Invitación expirada", className: "border-amber-200 bg-amber-50 text-amber-700" };
    default:
      return { label: "Sin acceso", className: "border-slate-200 bg-slate-100 text-slate-700" };
  }
}

function sortClients(items: AdminClientWorkspaceClient[]) {
  return [...items].sort((left, right) => (right.updatedAt?.getTime() ?? 0) - (left.updatedAt?.getTime() ?? 0));
}

function getRecordSummary(record: AdminClientWorkspaceRecord) {
  if (record.kind === "QUOTE_REQUEST") {
    return {
      eyebrow: "Solicitud",
      title: record.quoteRequest.projectType,
      detail: `${record.quoteRequest.budgetRange} · ${formatDate(record.updatedAt)}`
    };
  }

  const statusMeta = getProjectStatusMeta(record.project.status);
  return {
    eyebrow: "Proyecto",
    title: record.project.name,
    detail: `${statusMeta.label} · ${record.project.progress}%`
  };
}

function CopyEmailButton({ email, onCopied }: { email: string; onCopied: () => void }) {
  return (
    <button
      className="flex min-h-11 items-center gap-2 rounded-[16px] px-3 text-sm font-medium text-[#18344d] transition hover:bg-[#eef5fb] hover:text-[#10263b]"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        onCopied();
      }}
      type="button"
    >
      <Copy className="h-4 w-4" />
      Copiar email
    </button>
  );
}

export function AdminClientsWorkspace({
  clients,
  saveClientAction,
  savePhaseDefinitionAction,
  sendPhaseProposalAction,
  sendInviteAction,
  confirmPaymentAction,
  activatePhaseAction,
  onClientSelectionChange,
  updateQuoteAction
}: {
  clients: AdminClientWorkspaceClient[];
  saveClientAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  savePhaseDefinitionAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  sendPhaseProposalAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  sendInviteAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  confirmPaymentAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  activatePhaseAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  onClientSelectionChange?: (client: AdminClientWorkspaceClient) => void;
  updateQuoteAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<
    "all" | "attention" | "active" | "without-user" | "with-projects" | "with-quotes"
  >("all");
  const [sort, setSort] = useState<"recent" | "oldest" | "projects-desc" | "projects-asc">(
    "recent"
  );
  const [selectedClientKey, setSelectedClientKey] = useState(clients[0]?.key ?? "");
  const [selectedRecordKey, setSelectedRecordKey] = useState(clients[0]?.records[0]?.key ?? "");
  const [copiedClientKey, setCopiedClientKey] = useState<string | null>(null);
  const deferredSearch = useDeferredValue(search).trim().toLowerCase();
  const filteredClients = sortClients(
    clients.filter((client) => {
      if (!matchesClientSearch(client, deferredSearch)) {
        return false;
      }

      if (filter === "attention") {
        return !client.userId || client.portalAccess.status !== "ACTIVATED";
      }

      if (filter === "active") {
        return client.portalAccess.status === "ACTIVATED";
      }

      if (filter === "without-user") {
        return !client.userId;
      }

      if (filter === "with-projects") {
        return getClientProjectsCount(client) > 0;
      }

      if (filter === "with-quotes") {
        return getClientQuotesCount(client) > 0;
      }

      return true;
    })
  ).sort((left, right) => {
    if (sort === "oldest") {
      return (left.updatedAt?.getTime() ?? 0) - (right.updatedAt?.getTime() ?? 0);
    }

    if (sort === "projects-desc") {
      const projectDiff = getClientProjectsCount(right) - getClientProjectsCount(left);
      if (projectDiff !== 0) {
        return projectDiff;
      }

      return (right.updatedAt?.getTime() ?? 0) - (left.updatedAt?.getTime() ?? 0);
    }

    if (sort === "projects-asc") {
      const projectDiff = getClientProjectsCount(left) - getClientProjectsCount(right);
      if (projectDiff !== 0) {
        return projectDiff;
      }

      return (right.updatedAt?.getTime() ?? 0) - (left.updatedAt?.getTime() ?? 0);
    }

    return (right.updatedAt?.getTime() ?? 0) - (left.updatedAt?.getTime() ?? 0);
  });
  const selectedClient = filteredClients.find((client) => client.key === selectedClientKey) ?? filteredClients[0] ?? null;
  const selectedRecord = selectedClient?.records.find((record) => record.key === selectedRecordKey) ?? selectedClient?.records[0] ?? null;

  useEffect(() => {
    if (!selectedClient) {
      setSelectedClientKey("");
      setSelectedRecordKey("");
      return;
    }

    if (selectedClient.key !== selectedClientKey) setSelectedClientKey(selectedClient.key);
  }, [selectedClient, selectedClientKey]);

  useEffect(() => {
    if (!selectedClient) return;
    const nextRecord = selectedClient.records.find((record) => record.key === selectedRecordKey);
    if (!nextRecord && selectedClient.records[0]) setSelectedRecordKey(selectedClient.records[0].key);
  }, [selectedClient, selectedRecordKey]);

  useEffect(() => {
    if (!copiedClientKey) return;
    const timeout = window.setTimeout(() => setCopiedClientKey(null), 1800);
    return () => window.clearTimeout(timeout);
  }, [copiedClientKey]);

  useEffect(() => {
    if (selectedClient && onClientSelectionChange) {
      onClientSelectionChange(selectedClient);
    }
  }, [onClientSelectionChange, selectedClient]);

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AppStat label="Clientes" value={clients.length} />
        <AppStat label="Con acceso" value={clients.filter((client) => client.portalAccess.status === "ACTIVATED").length} />
        <AppStat label="Sin usuario" value={clients.filter((client) => !client.userId).length} />
        <AppStat label="Proyectos" value={clients.reduce((total, client) => total + getClientProjectsCount(client), 0)} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
        <AppSection
          description="Listado principal con búsqueda rápida, filtros útiles y scroll interno para trabajar sin romper la pantalla."
          eyebrow="Clientes"
          title="Directorio"
        >
          <div className="space-y-3">
            <div className="grid gap-3">
              <input
                className="input-base"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por nombre, email, teléfono o empresa"
                value={search}
              />
              <select
                className="input-base"
                onChange={(event) =>
                  setSort(
                    event.target.value as
                      | "recent"
                      | "oldest"
                      | "projects-desc"
                      | "projects-asc"
                  )
                }
                value={sort}
              >
                <option value="recent">Más reciente</option>
                <option value="oldest">Más antiguo</option>
                <option value="projects-desc">Más proyectos</option>
                <option value="projects-asc">Menos proyectos</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "Todos" },
                { key: "attention", label: "Atención" },
                { key: "active", label: "Acceso activo" },
                { key: "without-user", label: "Sin usuario" },
                { key: "with-projects", label: "Con proyectos" },
                { key: "with-quotes", label: "Con presupuestos" }
              ].map((item) => (
                <button
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition",
                    filter === item.key
                      ? "border-transparent bg-[#10263b] text-white"
                      : "border-[--app-line] bg-white text-[--app-ink]"
                  )}
                  key={item.key}
                  onClick={() =>
                    setFilter(
                      item.key as
                        | "all"
                        | "attention"
                        | "active"
                        | "without-user"
                        | "with-projects"
                        | "with-quotes"
                    )
                  }
                  type="button"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid max-h-[72vh] gap-3 overflow-y-auto pr-1">
            {filteredClients.length === 0 ? (
              <AppEmptyState
                description="No hay clientes que coincidan con el filtro actual."
                title="Sin resultados"
              />
            ) : (
              filteredClients.map((client) => {
                const attentionState = getClientAttentionState(client);
                const active = selectedClient?.key === client.key;

                return (
                  <button
                    className={cn(
                      "app-subtle-panel rounded-[22px] p-4 text-left transition",
                      active && "border-[#9bc3df] bg-[linear-gradient(135deg,rgba(15,95,142,0.08),rgba(19,129,172,0.08))]"
                    )}
                    key={client.key}
                    onClick={() => {
                      setSelectedClientKey(client.key);
                      setSelectedRecordKey(client.records[0]?.key ?? "");
                    }}
                    type="button"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold text-[--app-ink]">{client.name}</p>
                        <p className="mt-1 text-sm text-[--app-copy]">{client.companyName ?? "Sin empresa"}</p>
                      </div>
                      <span className={cn("inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]", attentionState.className)}>
                        {attentionState.label}
                      </span>
                    </div>
                    <div className="mt-3 grid gap-1 text-sm text-[--app-copy]">
                      <p className="break-all">{client.email}</p>
                      <p>{client.phone ?? "Sin teléfono"}</p>
                      <p>
                        {getClientProjectsCount(client)} proyectos · {getClientQuotesCount(client)} presupuestos
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </AppSection>

        {!selectedClient ? (
          <AppSection
            description="Cuando entren presupuestos o existan clientes del portal aparecerán aquí agrupados por cliente real."
            eyebrow="Detalle"
            title="Sin cliente seleccionado"
          >
            <AppEmptyState
              description="Selecciona un cliente del listado para ver sus datos, su usuario y los proyectos o presupuestos relacionados."
              title="No hay datos para mostrar"
            />
          </AppSection>
        ) : (
          <div className="grid gap-4">
            <AppSection
              actions={
                <AdminActionMenu>
                  <AdminActionMenuSection title="Cliente">
                    {selectedClient.phone ? (
                      <a
                        className="flex min-h-11 items-center gap-2 rounded-[16px] px-3 text-sm font-medium text-[#18344d] transition hover:bg-[#eef5fb] hover:text-[#10263b]"
                        href={`tel:${selectedClient.phone}`}
                      >
                        <Phone className="h-4 w-4" />
                        Llamar
                      </a>
                    ) : null}
                    <CopyEmailButton email={selectedClient.email} onCopied={() => setCopiedClientKey(selectedClient.key)} />
                  </AdminActionMenuSection>
                </AdminActionMenu>
              }
              description="Primero ves la información esencial del cliente y después el detalle del proyecto o presupuesto activo."
              eyebrow="Detalle"
              title={selectedClient.name}
            >
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div className="grid gap-4">
                  <div className="grid gap-3 md:grid-cols-2">
                    <AppStat
                      label="Email"
                      value={selectedClient.email}
                      valueClassName="text-lg sm:text-xl"
                    />
                    <AppStat
                      label="Teléfono"
                      value={selectedClient.phone ?? "Sin teléfono"}
                      valueClassName="text-lg sm:text-xl"
                    />
                    <AppStat label="Proyectos" value={getClientProjectsCount(selectedClient)} />
                    <AppStat label="Presupuestos" value={getClientQuotesCount(selectedClient)} />
                  </div>

                  <div className="grid max-h-[42vh] gap-3 overflow-y-auto pr-1">
                    {selectedClient.records.map((record) => {
                      const summary = getRecordSummary(record);
                      const active = selectedRecord?.key === record.key;

                      return (
                        <button
                          className={cn(
                            "rounded-[22px] border p-4 text-left transition",
                            active
                              ? "border-[#9bc3df] bg-[linear-gradient(135deg,rgba(15,95,142,0.08),rgba(19,129,172,0.08))]"
                              : "border-[--app-line] bg-white"
                          )}
                          key={record.key}
                          onClick={() => setSelectedRecordKey(record.key)}
                          type="button"
                        >
                          <p className="app-eyebrow">{summary.eyebrow}</p>
                          <p className="mt-2 text-base font-semibold text-[--app-ink]">{summary.title}</p>
                          <p className="mt-1 text-sm text-[--app-copy]">{summary.detail}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="app-subtle-panel rounded-[24px] p-5">
                    <p className="app-eyebrow">Acceso</p>
                    <span className={cn("mt-3 inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]", getClientAttentionState(selectedClient).className)}>
                      {getClientAttentionState(selectedClient).label}
                    </span>
                    {copiedClientKey === selectedClient.key ? (
                      <p className="mt-2 text-xs text-[#0f5f8e]">Email copiado</p>
                    ) : null}
                    <div className="mt-4 grid gap-3">
                      <a className="app-nav-link app-focus-ring" href={`mailto:${selectedClient.email}`}>
                        <Mail className="h-4 w-4 shrink-0" />
                        <span>
                          <span className="block text-sm font-semibold text-[--app-ink]">Email</span>
                          <span className="block break-all text-xs text-[--app-muted]">{selectedClient.email}</span>
                        </span>
                      </a>
                      {selectedClient.phone ? (
                        <a className="app-nav-link app-focus-ring" href={`tel:${selectedClient.phone}`}>
                          <Phone className="h-4 w-4 shrink-0" />
                          <span>
                            <span className="block text-sm font-semibold text-[--app-ink]">Teléfono</span>
                            <span className="block text-xs text-[--app-muted]">{selectedClient.phone}</span>
                          </span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="app-subtle-panel rounded-[24px] p-5">
                    <p className="app-eyebrow">Perfil</p>
                    <AdminClientProfileForm
                      action={saveClientAction}
                      client={selectedClient}
                    />
                  </div>

                  {selectedClient.userId ? (
                    <div className="app-subtle-panel rounded-[24px] p-5">
                      <p className="app-eyebrow">Usuario</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <Link className="app-link text-sm font-medium" href={`/admin/users/${selectedClient.userId}`}>
                          Gestionar usuario
                        </Link>
                        <AdminUserResetForm compact label="Restablecer usuario" userId={selectedClient.userId} />
                      </div>
                      <div className="mt-3">
                        <AdminClientAccessInviteForm
                          action={sendInviteAction}
                          client={selectedClient}
                        />
                      </div>
                      <div className="mt-3">
                        <AdminUserDeleteForm
                          confirmMessage={`Vas a eliminar el usuario ${selectedClient.email}. Esta acción no se puede deshacer.`}
                          label="Borrar usuario"
                          redirectTo="/admin/clients"
                          userId={selectedClient.userId}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </AppSection>

            {selectedRecord ? (
              selectedRecord.kind === "QUOTE_REQUEST" ? (
                <AppSection
                  description="Solicitud comercial vinculada a este cliente."
                  eyebrow="Presupuesto"
                  title={selectedRecord.quoteRequest.projectType}
                >
                  <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_420px]">
                    <div className="app-subtle-panel rounded-[24px] p-5">
                      <div className="grid gap-2 text-sm text-[--app-copy]">
                        <p><span className="font-semibold text-[--app-ink]">Estado:</span> {selectedRecord.quoteRequest.status}</p>
                        <p><span className="font-semibold text-[--app-ink]">Servicio:</span> {selectedRecord.quoteRequest.serviceName ?? selectedRecord.quoteRequest.serviceSelection ?? "Sin servicio"}</p>
                        <p><span className="font-semibold text-[--app-ink]">Presupuesto:</span> {selectedRecord.quoteRequest.budgetRange}</p>
                        <p><span className="font-semibold text-[--app-ink]">Timeline:</span> {selectedRecord.quoteRequest.timeline ?? "Sin definir"}</p>
                        <p><span className="font-semibold text-[--app-ink]">Objetivos:</span> {selectedRecord.quoteRequest.objectives}</p>
                      </div>
                    </div>
                    <div className="app-subtle-panel rounded-[24px] p-5">
                      <AdminQuoteRequestUpdateForm
                        action={updateQuoteAction}
                        quoteRequest={selectedRecord.quoteRequest}
                      />
                    </div>
                  </div>
                </AppSection>
              ) : (
                <AppSection
                  actions={
                    <div className="flex flex-wrap gap-3">
                      {selectedRecord.project.webPreviewUrl ? (
                        <Button href={selectedRecord.project.webPreviewUrl}>Abrir web</Button>
                      ) : null}
                    </div>
                  }
                  description="Vista reducida al lifecycle del proyecto: pago, activacion de fase y notificacion automatica."
                  eyebrow="Proyecto"
                  title={selectedRecord.project.name}
                >
                  <div className="grid gap-4">
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                      <AppStat label="Estado" value={getProjectStatusMeta(selectedRecord.project.status).label} />
                      <AppStat label="Fases" value={selectedRecord.project.phases.length} />
                      <AppStat label="Portal" value={selectedRecord.project.clientStatusTitle ?? selectedRecord.project.currentPhase ?? "Pendiente"} />
                      <AppStat label="Workspace" value={selectedRecord.project.workspaceFolderName ?? "Sin carpeta"} />
                    </div>

                    <AdminProjectLifecyclePanel
                      activatePhaseAction={activatePhaseAction}
                      confirmPaymentAction={confirmPaymentAction}
                      project={selectedRecord.project}
                      savePhaseDefinitionAction={savePhaseDefinitionAction}
                      sendPhaseProposalAction={sendPhaseProposalAction}
                    />
                  </div>
                </AppSection>
              )
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
