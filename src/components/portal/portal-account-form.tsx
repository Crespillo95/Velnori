"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { accountProfileSchema } from "@/lib/portal/schemas";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Guardando..." : "Guardar cambios"}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function PortalAccountForm({
  action,
  defaultValues,
  email
}: {
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  defaultValues: Record<string, string>;
  email: string;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = accountProfileSchema.safeParse({
          name: formData.get("name"),
          phone: formData.get("phone"),
          companyName: formData.get("companyName"),
          taxId: formData.get("taxId"),
          billingAddress: formData.get("billingAddress"),
          companyLegalName: formData.get("companyLegalName"),
          vatNumber: formData.get("vatNumber")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Nombre</span>
          <Input defaultValue={state.values?.name ?? defaultValues.name} name="name" required />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "name")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Telefono</span>
          <Input defaultValue={state.values?.phone ?? defaultValues.phone} name="phone" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phone")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Empresa</span>
          <Input
            defaultValue={state.values?.companyName ?? defaultValues.companyName}
            name="companyName"
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "companyName")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">NIF o tax ID</span>
          <Input defaultValue={state.values?.taxId ?? defaultValues.taxId} name="taxId" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "taxId")} />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Email</span>
          <Input disabled readOnly value={email} />
          <p className="mt-2 text-xs leading-6 text-black/45">
            El email no se edita aqui para no comprometer la autenticacion.
          </p>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Razon social</span>
          <Input
            defaultValue={state.values?.companyLegalName ?? defaultValues.companyLegalName}
            name="companyLegalName"
          />
          <FieldError
            error={getFirstError(clientErrors, state.fieldErrors, "companyLegalName")}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">IVA intracomunitario</span>
          <Input defaultValue={state.values?.vatNumber ?? defaultValues.vatNumber} name="vatNumber" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "vatNumber")} />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">
            Direccion de facturacion
          </span>
          <Textarea
            defaultValue={state.values?.billingAddress ?? defaultValues.billingAddress}
            name="billingAddress"
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "billingAddress")} />
        </label>
      </div>

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
