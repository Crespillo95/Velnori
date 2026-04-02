"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import type { AdminClientWorkspaceClient } from "@/lib/admin/client-workspace";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { adminClientAccessInviteSchema } from "@/lib/portal/schemas";
import { formatDate } from "@/lib/utils";

function SubmitButton({
  disabled,
  label
}: {
  disabled: boolean;
  label: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={disabled || pending} type="submit">
      {pending ? "Enviando..." : label}
    </Button>
  );
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

function getStatusClassName(status: AdminClientWorkspaceClient["portalAccess"]["status"]) {
  switch (status) {
    case "ACTIVATED":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "INVITATION_SENT":
      return "border-sky-200 bg-sky-50 text-sky-700";
    case "INVITATION_EXPIRED":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "NO_ACCESS":
    default:
      return "border-black/10 bg-white/72 text-black/65";
  }
}

function getButtonLabel(status: AdminClientWorkspaceClient["portalAccess"]["status"]) {
  switch (status) {
    case "NO_ACCESS":
      return "Enviar activación";
    case "INVITATION_EXPIRED":
      return "Reenviar invitación";
    case "INVITATION_SENT":
      return "Reenviar invitación";
    case "ACTIVATED":
    default:
      return "Cuenta activada";
  }
}

export function AdminClientAccessInviteForm({
  action,
  client,
  projectLabel
}: {
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  client: AdminClientWorkspaceClient;
  projectLabel?: string | null;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const isDisabled = !client.userId || client.portalAccess.status === "ACTIVATED";

  return (
    <form
      action={formAction}
      className="space-y-4"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = adminClientAccessInviteSchema.safeParse({
          clientUserId: formData.get("clientUserId"),
          email: formData.get("email"),
          clientName: formData.get("clientName"),
          companyName: formData.get("companyName"),
          projectLabel: formData.get("projectLabel")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <input name="clientUserId" type="hidden" value={client.userId ?? ""} />
      <input name="email" type="hidden" value={client.email} />
      <input name="clientName" type="hidden" value={client.name} />
      <input name="companyName" type="hidden" value={client.companyName ?? ""} />
      <input name="projectLabel" type="hidden" value={projectLabel ?? ""} />

      <div className={`rounded-[22px] border px-4 py-4 ${getStatusClassName(client.portalAccess.status)}`}>
        <p className="text-[11px] uppercase tracking-[0.22em]">Estado de acceso</p>
        <p className="mt-2 text-lg font-semibold">{client.portalAccess.label}</p>
        <p className="mt-2 text-sm leading-7">{client.portalAccess.detail}</p>
        {client.portalAccess.latestInvite ? (
          <p className="mt-3 text-sm leading-7">
            Última invitación: {formatDate(client.portalAccess.latestInvite.createdAt)}
            {client.portalAccess.latestInvite.sentAt
              ? ` · enviada ${formatDate(client.portalAccess.latestInvite.sentAt)}`
              : " · no enviada"}
          </p>
        ) : null}
      </div>

      {!client.userId ? (
        <p className="text-sm text-black/58">
          Guarda primero el perfil del cliente para crear su usuario autenticable y poder enviar
          la invitación.
        </p>
      ) : null}

      <FieldError error={getFirstError(clientErrors, state.fieldErrors, "clientUserId")} />
      <FormMessage message={state.message} status={state.status} />
      <SubmitButton disabled={isDisabled} label={getButtonLabel(client.portalAccess.status)} />
    </form>
  );
}
