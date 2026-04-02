"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { adminClientProfileSchema } from "@/lib/portal/schemas";
import type { AdminClientWorkspaceClient } from "@/lib/admin/client-workspace";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Guardando..." : "Guardar cliente"}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function AdminClientProfileForm({
  action,
  client
}: {
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  client: AdminClientWorkspaceClient;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const [draft, setDraft] = useState({
    name: client.name,
    email: client.email,
    phone: client.phone ?? "",
    companyName: client.companyName ?? ""
  });

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = adminClientProfileSchema.safeParse({
          clientId: formData.get("clientId"),
          clientGroupEmail: formData.get("clientGroupEmail"),
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          companyName: formData.get("companyName")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <input name="clientId" type="hidden" value={client.userId ?? ""} />
      <input name="clientGroupEmail" type="hidden" value={client.email} />

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Nombre</span>
          <Input
            name="name"
            onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
            value={draft.name}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "name")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Email</span>
          <Input
            name="email"
            onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))}
            type="email"
            value={draft.email}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "email")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Teléfono</span>
          <Input
            name="phone"
            onChange={(event) => setDraft((current) => ({ ...current, phone: event.target.value }))}
            value={draft.phone}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phone")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Empresa</span>
          <Input
            name="companyName"
            onChange={(event) =>
              setDraft((current) => ({ ...current, companyName: event.target.value }))
            }
            value={draft.companyName}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "companyName")} />
        </label>
      </div>

      {!client.userId ? (
        <p className="rounded-[22px] border border-[#caa76a]/24 bg-[#fff5df] px-4 py-3 text-sm text-[#8a5e18]">
          Este registro viene de presupuestos antiguos sin cliente enlazado. Al guardar, se creará
          o vinculará el cliente real y se sincronizarán sus solicitudes.
        </p>
      ) : null}

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
