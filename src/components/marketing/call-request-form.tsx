"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { usePublicForm } from "@/hooks/use-public-form";
import { requestCallAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { callRequestSchema } from "@/lib/validation/forms";

import { FormRuntimeMetadataFields } from "@/components/marketing/form-runtime-metadata-fields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  mergeDescribedBy,
  PublicFormConsentField,
  PublicFormFieldError,
  PublicFormFieldHint,
  PublicFormPrivacyNotice,
  PublicFormStatusPanel
} from "@/components/marketing/public-form-feedback";

function SubmitCallRequestButton({
  label,
  isBusy,
  isLocked
}: {
  label: string;
  isBusy: boolean;
  isLocked: boolean;
}) {
  const { pending } = useFormStatus();
  const disabled = pending || isBusy || isLocked;

  return (
    <Button aria-disabled={disabled} disabled={disabled} type="submit">
      {pending || isBusy ? "Enviando..." : isLocked ? "Solicitud registrada" : label}
    </Button>
  );
}

type CallRequestFieldName =
  | "name"
  | "email"
  | "company"
  | "timezone"
  | "availability"
  | "notes"
  | "privacyConsent";

export function CallRequestForm({
  introEyebrow = "Solicitud de llamada",
  introText = "Déjanos el negocio, el contexto del proyecto y las franjas que mejor te encajan para proponerte una llamada útil.",
  expectationText = "Respuesta por email en el siguiente tramo laborable con propuesta de franja, aclaración o siguiente paso útil según el caso.",
  source = "book-call-request",
  submitLabel = "Solicitar llamada",
  successTitle = "Solicitud de llamada enviada",
  successActions = [
    { href: "/process", label: "Ver proceso", variant: "secondary" },
    { href: "/quote", label: "Pedir propuesta", variant: "ghost" }
  ]
}: {
  introEyebrow?: string;
  introText?: string;
  expectationText?: string;
  source?: string;
  submitLabel?: string;
  successTitle?: string;
  successActions?: FormActionLink[];
}) {
  const [state, formAction] = useActionState(requestCallAction, idleActionState);
  const {
    clearFieldError,
    displayMessage,
    displayState,
    formRef,
    getFieldError,
    handleSubmit,
    isSubmissionLocked,
    isSubmitting,
    releaseSubmissionLock,
    statusRef
  } = usePublicForm<CallRequestFieldName>({
    state,
    schema: callRequestSchema,
    fieldOrder: ["name", "email", "company", "timezone", "availability", "notes", "privacyConsent"],
    successPersistenceKey: "velnori:book-submitted"
  });
  const statusMessage = displayMessage;
  const isFormDisabled = isSubmitting || isSubmissionLocked;

  return (
    <form
      action={formAction}
      aria-busy={isSubmitting}
      className="dark-form-panel space-y-5"
      noValidate
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <div className="border-b border-white/10 pb-5">
        <p className="subtle-kicker">{introEyebrow}</p>
        <p className="mt-3 max-w-[34rem] text-sm leading-7 text-white/72">
          {introText}
        </p>
      </div>
      <FormRuntimeMetadataFields source={source} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="call-request-name">
            Nombre <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("call-request-name-help", getFieldError("name") ? "call-request-name-error" : undefined)}
            aria-invalid={Boolean(getFieldError("name"))}
            autoComplete="name"
            disabled={isFormDisabled}
            id="call-request-name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder="Tu nombre"
            required
          />
          <PublicFormFieldHint id="call-request-name-help">
            Obligatorio. Usa el nombre de quien coordinará la llamada.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="call-request-name-error"
            message={getFieldError("name")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="call-request-email">
            Email <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("call-request-email-help", getFieldError("email") ? "call-request-email-error" : undefined)}
            aria-invalid={Boolean(getFieldError("email"))}
            autoComplete="email"
            disabled={isFormDisabled}
            id="call-request-email"
            name="email"
            onChange={() => clearFieldError("email")}
            placeholder="nombre@empresa.com"
            required
            type="email"
          />
          <PublicFormFieldHint id="call-request-email-help">
            Obligatorio. Enviaremos aquí la propuesta de franja o el siguiente paso útil.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="call-request-email-error"
            message={getFieldError("email")}
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="call-request-company">
            Negocio o proyecto
          </label>
          <Input
            aria-describedby={mergeDescribedBy("call-request-company-help", getFieldError("company") ? "call-request-company-error" : undefined)}
            aria-invalid={Boolean(getFieldError("company"))}
            autoComplete="organization"
            disabled={isFormDisabled}
            id="call-request-company"
            name="company"
            onChange={() => clearFieldError("company")}
            placeholder="Marca, estudio o proyecto"
          />
          <PublicFormFieldHint id="call-request-company-help">
            Opcional. Indica el negocio o proyecto para entender mejor el contexto.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="call-request-company-error"
            message={getFieldError("company")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="call-request-timezone">
            Zona horaria <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("call-request-timezone-help", getFieldError("timezone") ? "call-request-timezone-error" : undefined)}
            aria-invalid={Boolean(getFieldError("timezone"))}
            defaultValue="Europe/Madrid"
            disabled={isFormDisabled}
            id="call-request-timezone"
            name="timezone"
            onChange={() => clearFieldError("timezone")}
            placeholder="Europe/Madrid"
            required
          />
          <PublicFormFieldHint id="call-request-timezone-help">
            Obligatorio. La usamos para proponerte una franja correcta desde el primer email.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="call-request-timezone-error"
            message={getFieldError("timezone")}
          />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="call-request-availability">
          Disponibilidad o preferencia horaria <span aria-hidden="true">*</span>
          <span className="sr-only"> obligatorio</span>
        </label>
        <Textarea
          aria-describedby={
            mergeDescribedBy(
              "call-request-availability-help",
              getFieldError("availability") ? "call-request-availability-error" : undefined
            )
          }
          aria-invalid={Boolean(getFieldError("availability"))}
          disabled={isFormDisabled}
          id="call-request-availability"
          name="availability"
          onChange={() => clearFieldError("availability")}
          placeholder="Ejemplo: martes y jueves por la mañana, o cualquier tarde entre 16:00 y 18:30."
          required
        />
        <PublicFormFieldHint id="call-request-availability-help">
          Obligatorio. Indica al menos una franja o preferencia concreta para que podamos proponerte disponibilidad real.
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="call-request-availability-error"
          message={getFieldError("availability")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="call-request-notes">
          Contexto del proyecto <span aria-hidden="true">*</span>
          <span className="sr-only"> obligatorio</span>
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("call-request-notes-help", getFieldError("notes") ? "call-request-notes-error" : undefined)}
          aria-invalid={Boolean(getFieldError("notes"))}
          disabled={isFormDisabled}
          id="call-request-notes"
          name="notes"
          onChange={() => clearFieldError("notes")}
          placeholder="Cuéntanos qué necesitas resolver, en qué punto está el proyecto y qué te gustaría ordenar en la llamada."
          required
        />
        <PublicFormFieldHint id="call-request-notes-help">
          Obligatorio. Resume el proyecto, la urgencia y qué necesitas decidir en la llamada.
        </PublicFormFieldHint>
        <PublicFormFieldError id="call-request-notes-error" message={getFieldError("notes")} />
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          Qué pasa después
        </p>
        <p className="text-sm leading-7 text-white/72">{expectationText}</p>
      </div>
      <PublicFormConsentField
        checkboxId="call-request-privacy-consent"
        disabled={isFormDisabled}
        error={getFieldError("privacyConsent")}
        errorId="call-request-privacy-consent-error"
        helpId="call-request-privacy-consent-help"
        onChange={() => clearFieldError("privacyConsent")}
      />
      <PublicFormPrivacyNotice dataUseText="Usaremos estos datos para coordinar la llamada y proponerte una franja o el siguiente paso correcto. No dejamos la solicitud en una agenda vacía ni la compartimos fuera del servicio." />
      <PublicFormStatusPanel
        actions={successActions}
        message={statusMessage}
        inlineAction={
          isSubmissionLocked
            ? {
                label: "Solicitar otra llamada",
                onClick: () => {
                  releaseSubmissionLock();
                  requestAnimationFrame(() => {
                    document.getElementById("call-request-name")?.focus();
                  });
                }
              }
            : undefined
        }
        state={displayState}
        statusRef={statusRef}
        successTitle={successTitle}
      />
      <SubmitCallRequestButton
        isBusy={isSubmitting}
        isLocked={isSubmissionLocked}
        label={submitLabel}
      />
    </form>
  );
}
