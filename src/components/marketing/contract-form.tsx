"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { PublicFormConsentField, PublicFormPrivacyNotice } from "@/components/marketing/public-form-feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  buildContractFieldErrors,
  idleContractActionState,
  type ContractActionState
} from "@/lib/portal/contract-state";
import { contractSchema } from "@/lib/validation/forms";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Registrando..." : "Contratar y crear acceso"}</Button>;
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-[#ff8d8d]">{message}</p>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function ContractForm({
  action
}: {
  action: (state: ContractActionState, formData: FormData) => Promise<ContractActionState>;
}) {
  const [state, formAction] = useActionState(action, idleContractActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});

  return (
    <form
      action={formAction}
      className="dark-form-panel space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = contractSchema.safeParse({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          companyName: formData.get("companyName"),
          companyLegalName: formData.get("companyLegalName"),
          vatNumber: formData.get("vatNumber"),
          billingAddress: formData.get("billingAddress"),
          projectName: formData.get("projectName"),
          serviceType: formData.get("serviceType"),
          recurringPlan: formData.get("recurringPlan"),
          projectBrief: formData.get("projectBrief"),
          privacyConsent: formData.get("privacyConsent")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(buildContractFieldErrors(parsed.error));
          return;
        }

        setClientErrors({});
      }}
    >
      <div className="border-b border-white/10 pb-5">
        <p className="subtle-kicker">Onboarding de cliente</p>
        <p className="mt-3 max-w-[40rem] text-sm leading-7 text-white/72">
          Esta pagina sirve para cerrar la contratacion y dejar creado el acceso privado del
          cliente sin pasar por registro libre.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Nombre del contacto *</span>
          <Input defaultValue={state.values?.name} name="name" required />
          <FieldError message={getFirstError(clientErrors, state.fieldErrors, "name")} />
        </label>
        <label className="block">
          <span className="field-label">Email profesional *</span>
          <Input defaultValue={state.values?.email} name="email" required type="email" />
          <FieldError message={getFirstError(clientErrors, state.fieldErrors, "email")} />
        </label>
        <label className="block">
          <span className="field-label">Telefono</span>
          <Input defaultValue={state.values?.phone} name="phone" />
          <FieldError message={getFirstError(clientErrors, state.fieldErrors, "phone")} />
        </label>
        <label className="block">
          <span className="field-label">Empresa *</span>
          <Input defaultValue={state.values?.companyName} name="companyName" required />
          <FieldError message={getFirstError(clientErrors, state.fieldErrors, "companyName")} />
        </label>
        <label className="block">
          <span className="field-label">Razon social</span>
          <Input defaultValue={state.values?.companyLegalName} name="companyLegalName" />
          <FieldError
            message={getFirstError(clientErrors, state.fieldErrors, "companyLegalName")}
          />
        </label>
        <label className="block">
          <span className="field-label">IVA / NIF</span>
          <Input defaultValue={state.values?.vatNumber} name="vatNumber" />
          <FieldError message={getFirstError(clientErrors, state.fieldErrors, "vatNumber")} />
        </label>
      </div>

      <label className="block">
        <span className="field-label">Direccion de facturacion *</span>
        <Textarea defaultValue={state.values?.billingAddress} name="billingAddress" required />
        <FieldError message={getFirstError(clientErrors, state.fieldErrors, "billingAddress")} />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Nombre del proyecto *</span>
          <Input defaultValue={state.values?.projectName} name="projectName" required />
          <FieldError message={getFirstError(clientErrors, state.fieldErrors, "projectName")} />
        </label>
        <label className="block">
          <span className="field-label">Servicio contratado *</span>
          <Input defaultValue={state.values?.serviceType} name="serviceType" required />
          <FieldError message={getFirstError(clientErrors, state.fieldErrors, "serviceType")} />
        </label>
      </div>

      <label className="block">
        <span className="field-label">Plan recurrente</span>
        <Input
          defaultValue={state.values?.recurringPlan}
          name="recurringPlan"
          placeholder="Sin plan / Mantenimiento mensual / Web Care Retainer"
        />
        <FieldError message={getFirstError(clientErrors, state.fieldErrors, "recurringPlan")} />
      </label>

      <label className="block">
        <span className="field-label">Brief del proyecto *</span>
        <Textarea defaultValue={state.values?.projectBrief} name="projectBrief" required />
        <FieldError message={getFirstError(clientErrors, state.fieldErrors, "projectBrief")} />
      </label>

      <PublicFormPrivacyNotice dataUseText="Usaremos estos datos para abrir el proyecto, configurar facturacion y preparar el acceso privado del cliente." />
      <PublicFormConsentField
        checkboxId="contract-privacy"
        error={getFirstError(clientErrors, state.fieldErrors, "privacyConsent")}
        errorId="contract-privacy-error"
        helpId="contract-privacy-help"
      />

      {state.message ? (
        <div
          className={
            state.status === "success"
              ? "rounded-[20px] border border-[#6fc8da]/18 bg-[#159db0]/10 px-4 py-4 text-sm text-[#9fe4ee]"
              : "rounded-[20px] border border-[#ff8d8d]/18 bg-[#7a2c2c]/18 px-4 py-4 text-sm text-[#ffb2b2]"
          }
        >
          <p className="leading-7">{state.message}</p>
          {state.status === "success" && state.nextUrl && state.nextLabel ? (
            <div className="mt-4 flex flex-wrap gap-3">
              <Button href={state.nextUrl} variant="secondary">
                {state.nextLabel}
              </Button>
              <Link className="inline-flex min-h-12 items-center text-sm text-white/72" href="/login">
                Ir al login
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}

      <SubmitButton />
    </form>
  );
}
