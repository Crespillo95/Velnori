"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { usePublicForm } from "@/hooks/use-public-form";
import { bookMeetingAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { bookingSchema } from "@/lib/validation/forms";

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

function SubmitBookingButton({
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

type BookingFieldName =
  | "name"
  | "email"
  | "company"
  | "timezone"
  | "startsAt"
  | "notes"
  | "privacyConsent";

export function BookingForm({
  slots,
  introEyebrow = "Agenda del estudio",
  introText = "Selecciona un slot real y añade contexto para preparar mejor la llamada desde el principio.",
  expectationText = "Confirmación manual por email en el siguiente tramo laborable. Si hay que ajustar la franja, te propondremos la alternativa en la misma conversación.",
  source = "booking-form",
  submitLabel = "Solicitar llamada",
  availabilityNote,
  successTitle = "Solicitud registrada",
  successActions = [
    { href: "/process", label: "Ver proceso", variant: "secondary" },
    { href: "/contact", label: "Enviar más contexto", variant: "ghost" }
  ]
}: {
  slots: Array<{ startsAt: Date; endsAt: Date; label: string }>;
  introEyebrow?: string;
  introText?: string;
  expectationText?: string;
  source?: string;
  submitLabel?: string;
  availabilityNote?: string;
  successTitle?: string;
  successActions?: FormActionLink[];
}) {
  const [state, formAction] = useActionState(bookMeetingAction, idleActionState);
  const hasSlots = slots.length > 0;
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
  } = usePublicForm<BookingFieldName>({
    state,
    schema: bookingSchema,
    fieldOrder: ["name", "email", "company", "timezone", "startsAt", "notes", "privacyConsent"],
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
        {availabilityNote ? <p className="mt-3 text-sm leading-7 text-[#9fe4ee]">{availabilityNote}</p> : null}
      </div>
      <FormRuntimeMetadataFields source={source} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="booking-name">
            Nombre <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("booking-name-help", getFieldError("name") ? "booking-name-error" : undefined)}
            aria-invalid={Boolean(getFieldError("name"))}
            autoComplete="name"
            disabled={isFormDisabled}
            id="booking-name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder="Nombre"
            required
          />
          <PublicFormFieldHint id="booking-name-help">
            Obligatorio. Usa el nombre de quien asistirá a la llamada o coordinará la disponibilidad.
          </PublicFormFieldHint>
          <PublicFormFieldError id="booking-name-error" message={getFieldError("name")} />
        </div>
        <div>
          <label className="field-label" htmlFor="booking-email">
            Email <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("booking-email-help", getFieldError("email") ? "booking-email-error" : undefined)}
            aria-invalid={Boolean(getFieldError("email"))}
            autoComplete="email"
            disabled={isFormDisabled}
            id="booking-email"
            name="email"
            onChange={() => clearFieldError("email")}
            placeholder="Email"
            required
            type="email"
          />
          <PublicFormFieldHint id="booking-email-help">
            Obligatorio. Enviaremos aquí la confirmación, los ajustes de horario o el acceso a la reunión.
          </PublicFormFieldHint>
          <PublicFormFieldError id="booking-email-error" message={getFieldError("email")} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="booking-company">
            Empresa / estudio
          </label>
          <Input
            aria-describedby={mergeDescribedBy("booking-company-help", getFieldError("company") ? "booking-company-error" : undefined)}
            aria-invalid={Boolean(getFieldError("company"))}
            autoComplete="organization"
            disabled={isFormDisabled}
            id="booking-company"
            name="company"
            onChange={() => clearFieldError("company")}
            placeholder="Empresa / estudio"
          />
          <PublicFormFieldHint id="booking-company-help">
            Opcional. Útil si la llamada depende de equipo, marca o varios interlocutores.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="booking-company-error"
            message={getFieldError("company")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="booking-timezone">
            Zona horaria <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("booking-timezone-help", getFieldError("timezone") ? "booking-timezone-error" : undefined)}
            aria-invalid={Boolean(getFieldError("timezone"))}
            defaultValue="Europe/Madrid"
            disabled={isFormDisabled}
            id="booking-timezone"
            name="timezone"
            onChange={() => clearFieldError("timezone")}
            placeholder="Europe/Madrid"
            required
          />
          <PublicFormFieldHint id="booking-timezone-help">
            Obligatorio. La usaremos para confirmar la franja correcta sin errores de horario.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="booking-timezone-error"
            message={getFieldError("timezone")}
          />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="startsAt">
          Franja disponible <span aria-hidden="true">*</span>
          <span className="sr-only"> obligatorio</span>
        </label>
        <select
          aria-describedby={mergeDescribedBy("booking-starts-at-help", getFieldError("startsAt") ? "booking-starts-at-error" : undefined)}
          aria-invalid={Boolean(getFieldError("startsAt"))}
          className="input-base"
          defaultValue=""
          disabled={!hasSlots || isFormDisabled}
          id="startsAt"
          name="startsAt"
          onChange={() => clearFieldError("startsAt")}
          required
        >
          {hasSlots ? (
            <>
              <option value="">Selecciona una franja real</option>
              {slots.map((slot) => (
                <option key={slot.startsAt.toISOString()} value={slot.startsAt.toISOString()}>
                  {slot.startsAt.toLocaleString("es-ES", {
                    dateStyle: "medium",
                    timeStyle: "short"
                  })}{" "}
                  · {slot.label}
                </option>
              ))}
            </>
          ) : (
            <option value="">Sin horarios públicos disponibles ahora mismo</option>
          )}
        </select>
        <PublicFormFieldHint id="booking-starts-at-help">
          Obligatorio. Solo mostramos franjas reales; si una deja de estar libre te pediremos otra o te propondremos alternativa.
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="booking-starts-at-error"
          message={getFieldError("startsAt")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="booking-notes">
          Contexto del proyecto
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("booking-notes-help", getFieldError("notes") ? "booking-notes-error" : undefined)}
          aria-invalid={Boolean(getFieldError("notes"))}
          disabled={isFormDisabled}
          id="booking-notes"
          name="notes"
          onChange={() => clearFieldError("notes")}
          placeholder="Cuéntame el contexto para preparar la llamada."
        />
        <PublicFormFieldHint id="booking-notes-help">
          Opcional. Añade contexto, urgencia o decisiones abiertas para preparar mejor la conversación.
        </PublicFormFieldHint>
        <PublicFormFieldError id="booking-notes-error" message={getFieldError("notes")} />
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      {!hasSlots ? (
        <p className="text-sm text-white/52">
          La agenda pública no está abierta ahora mismo. Si quieres avanzar, escríbenos y te propondremos el siguiente paso.
        </p>
      ) : null}
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          Qué pasa después
        </p>
        <p className="text-sm leading-7 text-white/72">{expectationText}</p>
      </div>
      <PublicFormConsentField
        checkboxId="booking-privacy-consent"
        disabled={isFormDisabled}
        error={getFieldError("privacyConsent")}
        errorId="booking-privacy-consent-error"
        helpId="booking-privacy-consent-help"
        onChange={() => clearFieldError("privacyConsent")}
      />
      <PublicFormPrivacyNotice dataUseText="Usaremos estos datos para reservar o coordinar la llamada y responderte con la confirmación correcta. No abrimos una agenda falsa ni enviamos campañas ajenas a tu solicitud." />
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
                    document.getElementById("booking-name")?.focus();
                  });
                }
              }
            : undefined
        }
        state={displayState}
        statusRef={statusRef}
        successTitle={successTitle}
      />
      {hasSlots ? (
        <SubmitBookingButton
          isBusy={isSubmitting}
          isLocked={isSubmissionLocked}
          label={submitLabel}
        />
      ) : null}
    </form>
  );
}
