"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { adminProjectCreateSchema } from "@/lib/portal/schemas";
import type { AdminClientIntakeGroup, AdminPortalClient } from "@/lib/portal/types";
import { formatDate } from "@/lib/utils";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Creando..." : "Crear proyecto"}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

function extractBudgetValue(rawValue: string | null) {
  if (!rawValue) {
    return "";
  }

  const matches = rawValue.match(/\d+(?:[.,]\d+)?/g) ?? [];

  if (matches.length !== 1) {
    return "";
  }

  return matches[0].replace(",", ".");
}

function buildProjectDescription(project: AdminClientIntakeGroup["projects"][number]) {
  const parts = [
    `${
      project.source === "contract_request" ? "Contratacion registrada" : "Solicitud detectada"
    } el ${formatDate(project.createdAt)}.`,
    `Objetivo: ${project.objectives}`,
    project.timeline ? `Timing: ${project.timeline}` : null,
    project.references ? `Referencias: ${project.references}` : null,
    project.budgetRange ? `Presupuesto orientativo: ${project.budgetRange}` : null
  ].filter(Boolean);

  return parts.join("\n\n");
}

export function AdminProjectCreateForm({
  availableDemos,
  clients,
  intakeGroups,
  workspaceRoot,
  forcedClientEmail,
  action
}: {
  availableDemos: Array<{
    id: string;
    businessName: string;
    sector: string;
  }>;
  clients: AdminPortalClient[];
  intakeGroups: AdminClientIntakeGroup[];
  workspaceRoot: string;
  forcedClientEmail?: string;
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const [selectedClientKey, setSelectedClientKey] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [draft, setDraft] = useState({
    name: state.values?.name ?? "",
    serviceType: state.values?.serviceType ?? "",
    totalPrice: state.values?.totalPrice ?? "",
    currency: state.values?.currency ?? "EUR",
    description: state.values?.description ?? "",
    phase1Objective: state.values?.phase1Objective ?? "",
    phase1FunctionalScope: state.values?.phase1FunctionalScope ?? "",
    phase1TechnicalScope: state.values?.phase1TechnicalScope ?? "",
    phase1Roadmap: state.values?.phase1Roadmap ?? "",
    phase1Deliverables: state.values?.phase1Deliverables ?? "",
    phase1Exclusions: state.values?.phase1Exclusions ?? "",
    phase1Notes: state.values?.phase1Notes ?? ""
  });
  const availableClientGroups = useMemo<AdminClientIntakeGroup[]>(
    () =>
      intakeGroups.length
        ? intakeGroups
        : clients.map((client) => ({
            key: client.email.toLowerCase(),
            email: client.email,
            contactName: client.name,
            phone: null,
            companyName: client.companyName,
            existingUserId: client.id,
            projects: []
          })),
    [clients, intakeGroups]
  );
  const visibleClientGroups = useMemo(
    () =>
      forcedClientEmail
        ? availableClientGroups.filter(
            (group) => group.email.toLowerCase() === forcedClientEmail.toLowerCase()
          )
        : availableClientGroups,
    [availableClientGroups, forcedClientEmail]
  );

  const selectedClient = useMemo(
    () => visibleClientGroups.find((group) => group.key === selectedClientKey) ?? null,
    [selectedClientKey, visibleClientGroups]
  );
  const selectedProject =
    selectedClient?.projects.find((project) => project.intakeId === selectedProjectId) ??
    (selectedClient?.projects[0] ?? null);

  function applyProjectPrefill(project: AdminClientIntakeGroup["projects"][number] | null) {
    if (!project) {
      setDraft((current) => ({
        ...current,
        name: current.name,
        serviceType: current.serviceType,
        totalPrice: current.totalPrice,
        description: current.description
      }));
      return;
    }

    setDraft((current) => ({
      ...current,
      name: project.projectLabel,
      serviceType: project.serviceLabel ?? project.projectLabel,
      totalPrice: extractBudgetValue(project.budgetRange),
      description: buildProjectDescription(project),
      phase1Objective: project.objectives ?? "",
      phase1FunctionalScope: project.objectives ?? "",
      phase1TechnicalScope: "",
      phase1Roadmap: project.timeline ?? "",
      phase1Deliverables: "",
      phase1Exclusions: "",
      phase1Notes: project.references ?? ""
    }));
  }

  useEffect(() => {
    if (visibleClientGroups.length === 0) {
      setSelectedClientKey("");
      setSelectedProjectId("");
      return;
    }

    const forcedClient =
      (forcedClientEmail
        ? visibleClientGroups.find(
            (group) => group.email.toLowerCase() === forcedClientEmail.toLowerCase()
          )
        : null) ?? null;
    const fallbackClient = forcedClient ?? visibleClientGroups[0] ?? null;

    if (!fallbackClient) {
      return;
    }

    const needsClientReset = !visibleClientGroups.some((group) => group.key === selectedClientKey);
    const nextClient = needsClientReset ? fallbackClient : selectedClient;
    const nextProject =
      nextClient?.projects.find((project) => project.intakeId === selectedProjectId) ??
      nextClient?.projects[0] ??
      null;

    if (needsClientReset) {
      setSelectedClientKey(fallbackClient.key);
    }

    if ((nextProject?.intakeId ?? "") !== selectedProjectId) {
      setSelectedProjectId(nextProject?.intakeId ?? "");
      applyProjectPrefill(nextProject);
    }
  }, [
    forcedClientEmail,
    selectedClient,
    selectedClientKey,
    selectedProjectId,
    visibleClientGroups
  ]);

  return (
    <form
      action={formAction}
      className="grid gap-4 md:grid-cols-2"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = adminProjectCreateSchema.safeParse({
          clientUserId: formData.get("clientUserId"),
          quoteRequestId: formData.get("quoteRequestId"),
          contractRequestId: formData.get("contractRequestId"),
          demoPageId: formData.get("demoPageId"),
          name: formData.get("name"),
          description: formData.get("description"),
          serviceType: formData.get("serviceType"),
          totalPrice: formData.get("totalPrice"),
          currency: formData.get("currency"),
          phase1Objective: formData.get("phase1Objective"),
          phase1FunctionalScope: formData.get("phase1FunctionalScope"),
          phase1TechnicalScope: formData.get("phase1TechnicalScope"),
          phase1Roadmap: formData.get("phase1Roadmap"),
          phase1Deliverables: formData.get("phase1Deliverables"),
          phase1Exclusions: formData.get("phase1Exclusions"),
          phase1Notes: formData.get("phase1Notes")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <input name="clientUserId" type="hidden" value={selectedClient?.existingUserId ?? ""} />
      <input
        name="quoteRequestId"
        type="hidden"
        value={selectedProject?.source === "quote_request" ? selectedProject.intakeId : ""}
      />
      <input
        name="contractRequestId"
        type="hidden"
        value={selectedProject?.source === "contract_request" ? selectedProject.intakeId : ""}
      />

      <label className="block md:col-span-2">
        <span className="mb-2 block text-sm font-medium text-black/70">Cliente</span>
        <select
          className="input-base"
          onChange={(event) => {
            const nextKey = event.target.value;
            const nextClient =
              availableClientGroups.find((group) => group.key === nextKey) ?? null;
            const nextProject = nextClient?.projects[0] ?? null;

            setSelectedClientKey(nextKey);
            setSelectedProjectId(nextProject?.intakeId ?? "");
            applyProjectPrefill(nextProject);
          }}
          value={selectedClientKey}
        >
          {!forcedClientEmail ? <option value="">Selecciona un cliente o email detectado</option> : null}
          {visibleClientGroups.map((group) => (
            <option key={group.key} value={group.key}>
              {group.companyName ?? group.contactName} · {group.email}
            </option>
          ))}
        </select>
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "clientUserId")} />
        {selectedClient && selectedClient.projects.length === 0 ? (
          <p className="mt-2 text-sm text-black/55">
            Cliente ya dado de alta. Completa el proyecto manualmente o reutiliza sus datos
            existentes.
          </p>
        ) : null}
        {forcedClientEmail ? (
          <p className="mt-2 text-sm text-black/55">
            Cliente sincronizado con la selección actual del directorio.
          </p>
        ) : null}
        {visibleClientGroups.length === 0 ? (
          <p className="mt-2 text-sm text-black/55">
            Todavia no hay clientes ni solicitudes detectadas. Si acabas de enviar un alta,
            recarga la pagina para forzar la lectura mas reciente.
          </p>
        ) : null}
      </label>

      {selectedClient?.projects.length ? (
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Proyecto detectado</span>
          <select
            className="input-base"
            onChange={(event) => {
              const nextProject =
                selectedClient.projects.find((project) => project.intakeId === event.target.value) ??
                null;

              setSelectedProjectId(event.target.value);
              applyProjectPrefill(nextProject);
            }}
            value={selectedProjectId}
          >
            {selectedClient.projects.map((project) => (
              <option key={project.intakeId} value={project.intakeId}>
                {project.source === "contract_request" ? "Contrato" : "Presupuesto"} ·{" "}
                {project.projectLabel} · {project.serviceLabel ?? "Servicio sin catalogar"} ·{" "}
                {formatDate(project.createdAt)}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm text-black/55">
            Si el mismo email tiene varios proyectos, aqui eliges cual de las solicitudes
            autocompleta el alta.
          </p>
        </label>
      ) : null}

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Nombre del proyecto</span>
        <Input
          name="name"
          onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
          value={draft.name}
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "name")} />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Servicio</span>
        <Input
          name="serviceType"
          onChange={(event) =>
            setDraft((current) => ({ ...current, serviceType: event.target.value }))
          }
          value={draft.serviceType}
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "serviceType")} />
      </label>

      <label className="block md:col-span-2">
        <span className="mb-2 block text-sm font-medium text-black/70">Demo o plantilla base</span>
        <select className="input-base" defaultValue={state.values?.demoPageId ?? ""} name="demoPageId">
          <option value="">Sin demo base inicial</option>
          {availableDemos.map((demo) => (
            <option key={demo.id} value={demo.id}>
              {demo.businessName} · {demo.sector}
            </option>
          ))}
        </select>
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "demoPageId")} />
        <p className="mt-2 text-sm text-black/55">
          La carpeta física del proyecto se creará automáticamente dentro de{" "}
          <span className="font-mono text-[13px]">{workspaceRoot}</span>.
        </p>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Importe total</span>
        <Input
          min="0"
          name="totalPrice"
          onChange={(event) =>
            setDraft((current) => ({ ...current, totalPrice: event.target.value }))
          }
          step="0.01"
          type="number"
          value={draft.totalPrice}
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "totalPrice")} />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Divisa</span>
        <Input
          maxLength={3}
          name="currency"
          onChange={(event) =>
            setDraft((current) => ({ ...current, currency: event.target.value.toUpperCase() }))
          }
          value={draft.currency}
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "currency")} />
      </label>

      <label className="block md:col-span-2">
        <span className="mb-2 block text-sm font-medium text-black/70">Descripcion</span>
        <Textarea
          name="description"
          onChange={(event) =>
            setDraft((current) => ({ ...current, description: event.target.value }))
          }
          rows={6}
          value={draft.description}
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "description")} />
      </label>

      <div className="md:col-span-2 rounded-[24px] border border-[#dbe6ef] bg-[#f7fbfe] p-5">
        <p className="text-xs uppercase tracking-[0.22em] text-[#6f8396]">Fase 1</p>
        <h4 className="mt-2 text-xl font-semibold text-[#10263b]">Primera propuesta para el cliente</h4>
        <p className="mt-2 text-sm text-[#5b7084]">
          Esta definicion queda guardada dentro de la Fase 1 y sera la primera propuesta que podras enviar al cliente.
        </p>

        <div className="mt-5 grid gap-4">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-[#10263b]">Objetivo del proyecto</span>
            <Textarea
              name="phase1Objective"
              onChange={(event) => setDraft((current) => ({ ...current, phase1Objective: event.target.value }))}
              rows={3}
              value={draft.phase1Objective}
            />
            <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phase1Objective")} />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-[#10263b]">Alcance funcional</span>
            <Textarea
              name="phase1FunctionalScope"
              onChange={(event) => setDraft((current) => ({ ...current, phase1FunctionalScope: event.target.value }))}
              rows={4}
              value={draft.phase1FunctionalScope}
            />
            <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phase1FunctionalScope")} />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-[#10263b]">Alcance tecnico</span>
            <Textarea
              name="phase1TechnicalScope"
              onChange={(event) => setDraft((current) => ({ ...current, phase1TechnicalScope: event.target.value }))}
              rows={4}
              value={draft.phase1TechnicalScope}
            />
            <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phase1TechnicalScope")} />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-[#10263b]">Estructura inicial / roadmap</span>
            <Textarea
              name="phase1Roadmap"
              onChange={(event) => setDraft((current) => ({ ...current, phase1Roadmap: event.target.value }))}
              rows={4}
              value={draft.phase1Roadmap}
            />
            <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phase1Roadmap")} />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-[#10263b]">Entregables de esta fase</span>
            <Textarea
              name="phase1Deliverables"
              onChange={(event) => setDraft((current) => ({ ...current, phase1Deliverables: event.target.value }))}
              rows={4}
              value={draft.phase1Deliverables}
            />
            <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phase1Deliverables")} />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-[#10263b]">Exclusiones o no incluido</span>
            <Textarea
              name="phase1Exclusions"
              onChange={(event) => setDraft((current) => ({ ...current, phase1Exclusions: event.target.value }))}
              rows={4}
              value={draft.phase1Exclusions}
            />
            <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phase1Exclusions")} />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-[#10263b]">Observaciones</span>
            <Textarea
              name="phase1Notes"
              onChange={(event) => setDraft((current) => ({ ...current, phase1Notes: event.target.value }))}
              rows={3}
              value={draft.phase1Notes}
            />
            <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phase1Notes")} />
          </label>
        </div>
      </div>

      <div className="md:col-span-2">
        <FormMessage message={state.message} status={state.status} />
      </div>

      <div className="md:col-span-2">
        <SubmitButton />
      </div>
    </form>
  );
}
