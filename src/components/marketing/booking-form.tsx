"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState, useMemo } from "react";
import { useFormStatus } from "react-dom";

import { useLocale } from "@/components/i18n/locale-provider";
import { usePublicForm } from "@/hooks/use-public-form";
import { bookMeetingAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { siteConfig } from "@/lib/constants/site";
import { getPublicFormUiCopy } from "@/lib/i18n/public-forms";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";
import { getWhatsAppCta } from "@/lib/marketing/whatsapp";
import { getBookingSchema } from "@/lib/validation/forms";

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
  busyLabel,
  label,
  isBusy,
  isLocked,
  lockedLabel
}: {
  busyLabel: string;
  label: string;
  isBusy: boolean;
  isLocked: boolean;
  lockedLabel: string;
}) {
  const { pending } = useFormStatus();
  const disabled = pending || isBusy || isLocked;

  return (
    <Button aria-disabled={disabled} disabled={disabled} type="submit">
      {pending || isBusy ? busyLabel : isLocked ? lockedLabel : label}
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
  introEyebrow,
  introText,
  expectationText,
  source = "booking-form",
  submitLabel,
  availabilityNote,
  successTitle,
  successActions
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
  const { locale } = useLocale();
  const formCopy = getPublicFormUiCopy(locale);
  const whatsappCta = getWhatsAppCta(locale);
  const schema = useMemo(() => getBookingSchema(locale), [locale]);
  const replyWindow = getPublicReplyWindowWithTimezone(locale);
  const requiredText = locale === "en" ? " required" : " obligatorio";
  const copy =
    locale === "en"
      ? {
          busyLabel: formCopy.sending,
          companyHint:
            "Optional. Useful if the call depends on a team, brand, or several stakeholders.",
          companyLabel: "Company / studio",
          companyPlaceholder: "Company / studio",
          emailHint:
            "Required. We will send the confirmation, schedule adjustments, or meeting access here.",
          emailLabel: "Email",
          emailPlaceholder: "Email",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          expectationText: `Manual confirmation by email ${replyWindow}. If the slot needs adjusting, we will suggest the closest alternative in the same conversation.`,
          introEyebrow: "Studio calendar",
          introText:
            "Choose a real slot and add enough context so the call is useful from the start.",
          invalidFormMessage: "Review the marked fields before sending again.",
          lockedLabel: "Request recorded",
          nameHint:
            "Required. Use the name of the person who will join the call or coordinate availability.",
          nameLabel: "Name",
          namePlaceholder: "Name",
          nextStep: formCopy.nextStep,
          notesHint:
            "Optional. Add context, urgency, or open decisions so we can prepare the conversation better.",
          notesLabel: "Project context",
          notesPlaceholder: "Tell us the context so we can prepare the call.",
          noSlots:
            "There are no public time slots open right now. If you want to move forward, write to us and we will suggest the next step.",
          selectPlaceholder: "Choose a real time slot",
          submitLabel: "Request call",
          successActions: [
            { href: "/process", label: "View process", variant: "secondary" },
            { href: "/contact", label: "Send more context", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Request recorded",
          timezoneHint:
            "Required. We will use it to confirm the right slot without scheduling mistakes.",
          timezoneLabel: "Time zone",
          unavailableSlots: "No public slots available right now",
          availabilityHint:
            "Required. We only show real slots; if one is no longer free we will ask you to choose another or suggest an alternative.",
          availabilityLabel: "Available slot",
          inlineActionLabel: formCopy.requestAnotherCall,
          privacyText:
            "We will use this data to book or coordinate the call and reply with the right confirmation. We do not open a fake calendar or send campaigns unrelated to your request."
        }
      : {
          busyLabel: formCopy.sending,
          companyHint:
            "Opcional. Útil si la llamada depende de equipo, marca o varios interlocutores.",
          companyLabel: "Empresa / estudio",
          companyPlaceholder: "Empresa / estudio",
          emailHint:
            "Obligatorio. Enviaremos aquí la confirmación, los ajustes de horario o el acceso a la reunión.",
          emailLabel: "Email",
          emailPlaceholder: "Email",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          expectationText: `Confirmación manual por email ${replyWindow}. Si hay que ajustar la franja, te propondremos la alternativa en la misma conversación.`,
          introEyebrow: "Agenda del estudio",
          introText:
            "Selecciona un slot real y añade contexto para preparar mejor la llamada desde el principio.",
          invalidFormMessage: "Revisa los campos marcados antes de volver a enviar.",
          lockedLabel: "Solicitud registrada",
          nameHint:
            "Obligatorio. Usa el nombre de quien asistirá a la llamada o coordinará la disponibilidad.",
          nameLabel: "Nombre",
          namePlaceholder: "Nombre",
          nextStep: formCopy.nextStep,
          notesHint:
            "Opcional. Añade contexto, urgencia o decisiones abiertas para preparar mejor la conversación.",
          notesLabel: "Contexto del proyecto",
          notesPlaceholder: "Cuéntame el contexto para preparar la llamada.",
          noSlots:
            "La agenda pública no está abierta ahora mismo. Si quieres avanzar, escríbenos y te propondremos el siguiente paso.",
          selectPlaceholder: "Selecciona una franja real",
          submitLabel: "Solicitar llamada",
          successActions: [
            { href: "/process", label: "Ver proceso", variant: "secondary" },
            { href: "/contact", label: "Enviar más contexto", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Solicitud registrada",
          timezoneHint:
            "Obligatorio. La usaremos para confirmar la franja correcta sin errores de horario.",
          timezoneLabel: "Zona horaria",
          unavailableSlots: "Sin horarios públicos disponibles ahora mismo",
          availabilityHint:
            "Obligatorio. Solo mostramos franjas reales; si una deja de estar libre te pediremos otra o te propondremos alternativa.",
          availabilityLabel: "Franja disponible",
          inlineActionLabel: formCopy.requestAnotherCall,
          privacyText:
            "Usaremos estos datos para reservar o coordinar la llamada y responderte con la confirmación correcta. No abrimos una agenda falsa ni enviamos campañas ajenas a tu solicitud."
        };
  const resolvedIntroEyebrow = introEyebrow ?? copy.introEyebrow;
  const resolvedIntroText = introText ?? copy.introText;
  const resolvedExpectationText = expectationText ?? copy.expectationText;
  const resolvedSubmitLabel = submitLabel ?? copy.submitLabel;
  const resolvedSuccessTitle = successTitle ?? copy.successTitle;
  const resolvedSuccessActions = successActions ?? copy.successActions;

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
    schema,
    fieldOrder: ["name", "email", "company", "timezone", "startsAt", "notes", "privacyConsent"],
    successPersistenceKey: "velnori:book-submitted",
    invalidFormMessage: copy.invalidFormMessage
  });
  const statusMessage = displayMessage;
  const isFormDisabled = isSubmitting;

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
        <p className="subtle-kicker">{resolvedIntroEyebrow}</p>
        <p className="mt-3 max-w-[34rem] text-sm leading-7 text-white/72">
          {resolvedIntroText}
        </p>
        {availabilityNote ? <p className="mt-3 text-sm leading-7 text-[#9fe4ee]">{availabilityNote}</p> : null}
      </div>
      <FormRuntimeMetadataFields source={source} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="booking-name">
            {copy.nameLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("booking-name-help", getFieldError("name") ? "booking-name-error" : undefined)}
            aria-invalid={Boolean(getFieldError("name"))}
            autoComplete="name"
            disabled={isFormDisabled}
            id="booking-name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder={copy.namePlaceholder}
            required
          />
          <PublicFormFieldHint id="booking-name-help">
            {copy.nameHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="booking-name-error" message={getFieldError("name")} />
        </div>
        <div>
          <label className="field-label" htmlFor="booking-email">
            {copy.emailLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("booking-email-help", getFieldError("email") ? "booking-email-error" : undefined)}
            aria-invalid={Boolean(getFieldError("email"))}
            autoComplete="email"
            disabled={isFormDisabled}
            id="booking-email"
            name="email"
            onChange={() => clearFieldError("email")}
            placeholder={copy.emailPlaceholder}
            required
            type="email"
          />
          <PublicFormFieldHint id="booking-email-help">
            {copy.emailHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="booking-email-error" message={getFieldError("email")} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="booking-company">
            {copy.companyLabel}
          </label>
          <Input
            aria-describedby={mergeDescribedBy("booking-company-help", getFieldError("company") ? "booking-company-error" : undefined)}
            aria-invalid={Boolean(getFieldError("company"))}
            autoComplete="organization"
            disabled={isFormDisabled}
            id="booking-company"
            name="company"
            onChange={() => clearFieldError("company")}
            placeholder={copy.companyPlaceholder}
          />
          <PublicFormFieldHint id="booking-company-help">
            {copy.companyHint}
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="booking-company-error"
            message={getFieldError("company")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="booking-timezone">
            {copy.timezoneLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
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
            {copy.timezoneHint}
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="booking-timezone-error"
            message={getFieldError("timezone")}
          />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="startsAt">
          {copy.availabilityLabel} <span aria-hidden="true">*</span>
          <span className="sr-only">{requiredText}</span>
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
              <option value="">{copy.selectPlaceholder}</option>
              {slots.map((slot) => (
                <option key={slot.startsAt.toISOString()} value={slot.startsAt.toISOString()}>
                  {slot.startsAt.toLocaleString(locale === "en" ? "en-GB" : "es-ES", {
                    dateStyle: "medium",
                    timeStyle: "short"
                  })}{" "}
                  · {slot.label}
                </option>
              ))}
            </>
          ) : (
            <option value="">{copy.unavailableSlots}</option>
          )}
        </select>
        <PublicFormFieldHint id="booking-starts-at-help">
          {copy.availabilityHint}
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="booking-starts-at-error"
          message={getFieldError("startsAt")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="booking-notes">
          {copy.notesLabel}
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("booking-notes-help", getFieldError("notes") ? "booking-notes-error" : undefined)}
          aria-invalid={Boolean(getFieldError("notes"))}
          disabled={isFormDisabled}
          id="booking-notes"
          name="notes"
          onChange={() => clearFieldError("notes")}
          placeholder={copy.notesPlaceholder}
        />
        <PublicFormFieldHint id="booking-notes-help">
          {copy.notesHint}
        </PublicFormFieldHint>
        <PublicFormFieldError id="booking-notes-error" message={getFieldError("notes")} />
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      {!hasSlots ? (
        <p className="text-sm text-white/52">
          {copy.noSlots}
        </p>
      ) : null}
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          {copy.nextStep}
        </p>
        <p className="text-sm leading-7 text-white/72">{resolvedExpectationText}</p>
      </div>
      <PublicFormConsentField
        checkboxId="booking-privacy-consent"
        disabled={isFormDisabled}
        error={getFieldError("privacyConsent")}
        errorId="booking-privacy-consent-error"
        helpId="booking-privacy-consent-help"
        onChange={() => clearFieldError("privacyConsent")}
      />
      <PublicFormPrivacyNotice dataUseText={copy.privacyText} />
      <PublicFormStatusPanel
        actions={resolvedSuccessActions}
        errorActions={copy.errorActions}
        message={statusMessage}
        inlineAction={
          isSubmissionLocked
            ? {
                label: copy.inlineActionLabel,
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
        successTitle={resolvedSuccessTitle}
      />
      {hasSlots ? (
        <SubmitBookingButton
          busyLabel={copy.busyLabel}
          isBusy={isSubmitting}
          isLocked={isSubmissionLocked}
          label={resolvedSubmitLabel}
          lockedLabel={copy.lockedLabel}
        />
      ) : null}
    </form>
  );
}
