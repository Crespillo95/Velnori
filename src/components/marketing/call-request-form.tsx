"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState, useMemo } from "react";
import { useFormStatus } from "react-dom";

import { useLocale } from "@/components/i18n/locale-provider";
import { usePublicForm } from "@/hooks/use-public-form";
import { requestCallAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { siteConfig } from "@/lib/constants/site";
import { getPublicFormUiCopy } from "@/lib/i18n/public-forms";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";
import { getWhatsAppCta } from "@/lib/marketing/whatsapp";
import { getCallRequestSchema } from "@/lib/validation/forms";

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

type CallRequestFieldName =
  | "name"
  | "email"
  | "company"
  | "timezone"
  | "availability"
  | "notes"
  | "privacyConsent";

export function CallRequestForm({
  introEyebrow,
  introText,
  expectationText,
  source = "book-call-request",
  submitLabel,
  successTitle,
  successActions
}: {
  introEyebrow?: string;
  introText?: string;
  expectationText?: string;
  source?: string;
  submitLabel?: string;
  successTitle?: string;
  successActions?: FormActionLink[];
}) {
  const { locale } = useLocale();
  const formCopy = getPublicFormUiCopy(locale);
  const whatsappCta = getWhatsAppCta(locale);
  const schema = useMemo(() => getCallRequestSchema(locale), [locale]);
  const replyWindow = getPublicReplyWindowWithTimezone(locale);
  const requiredText = locale === "en" ? " required" : " obligatorio";
  const copy =
    locale === "en"
      ? {
          availabilityHint:
            "Required. Add at least one concrete time window or preference so we can suggest real availability.",
          availabilityLabel: "Availability or preferred time",
          availabilityPlaceholder:
            "Example: Tuesday and Thursday mornings, or any afternoon between 16:00 and 18:30.",
          busyLabel: formCopy.sending,
          companyHint:
            "Optional. Add the business or project so we understand the context better.",
          companyLabel: "Business or project",
          companyPlaceholder: "Brand, studio, or project",
          emailHint:
            "Required. We will send the proposed slot or the most useful next step here.",
          emailLabel: "Email",
          emailPlaceholder: "name@company.com",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          expectationText: `Reply by email ${replyWindow} with a proposed slot, clarification, or the most useful next step depending on the case.`,
          introEyebrow: "Call request",
          introText:
            "Leave us the business, the project context, and the time windows that suit you best so we can suggest a useful call.",
          invalidFormMessage: "Review the marked fields before sending again.",
          lockedLabel: "Request recorded",
          nameHint: "Required. Use the name of the person who will coordinate the call.",
          nameLabel: "Name",
          namePlaceholder: "Your name",
          nextStep: formCopy.nextStep,
          notesHint:
            "Required. Summarise the project, urgency, and what you need to decide during the call.",
          notesLabel: "Project context",
          notesPlaceholder:
            "Tell us what you need to solve, where the project stands, and what you want to clarify on the call.",
          submitLabel: "Request call",
          successActions: [
            { href: "/process", label: "View process", variant: "secondary" },
            { href: "/quote", label: "Request proposal", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Call request sent",
          timezoneHint:
            "Required. We use it to suggest the right slot from the first email.",
          timezoneLabel: "Time zone",
          inlineActionLabel: formCopy.requestAnotherCall,
          privacyText:
            "We will use this data to coordinate the call and suggest the right slot or next step. We do not leave the request in an empty calendar or share it outside the service."
        }
      : {
          availabilityHint:
            "Obligatorio. Indica al menos una franja o preferencia concreta para que podamos proponerte disponibilidad real.",
          availabilityLabel: "Disponibilidad o preferencia horaria",
          availabilityPlaceholder:
            "Ejemplo: martes y jueves por la mañana, o cualquier tarde entre 16:00 y 18:30.",
          busyLabel: formCopy.sending,
          companyHint:
            "Opcional. Indica el negocio o proyecto para entender mejor el contexto.",
          companyLabel: "Negocio o proyecto",
          companyPlaceholder: "Marca, estudio o proyecto",
          emailHint:
            "Obligatorio. Enviaremos aquí la propuesta de franja o el siguiente paso útil.",
          emailLabel: "Email",
          emailPlaceholder: "nombre@empresa.com",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          expectationText: `Respuesta por email ${replyWindow} con propuesta de franja, aclaración o siguiente paso útil según el caso.`,
          introEyebrow: "Solicitud de llamada",
          introText:
            "Déjanos el negocio, el contexto del proyecto y las franjas que mejor te encajan para proponerte una llamada útil.",
          invalidFormMessage: "Revisa los campos marcados antes de volver a enviar.",
          lockedLabel: "Solicitud registrada",
          nameHint:
            "Obligatorio. Usa el nombre de quien coordinará la llamada.",
          nameLabel: "Nombre",
          namePlaceholder: "Tu nombre",
          nextStep: formCopy.nextStep,
          notesHint:
            "Obligatorio. Resume el proyecto, la urgencia y qué necesitas decidir en la llamada.",
          notesLabel: "Contexto del proyecto",
          notesPlaceholder:
            "Cuéntanos qué necesitas resolver, en qué punto está el proyecto y qué te gustaría ordenar en la llamada.",
          submitLabel: "Solicitar llamada",
          successActions: [
            { href: "/process", label: "Ver proceso", variant: "secondary" },
            { href: "/quote", label: "Pedir propuesta", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Solicitud de llamada enviada",
          timezoneHint:
            "Obligatorio. La usamos para proponerte una franja correcta desde el primer email.",
          timezoneLabel: "Zona horaria",
          inlineActionLabel: formCopy.requestAnotherCall,
          privacyText:
            "Usaremos estos datos para coordinar la llamada y proponerte una franja o el siguiente paso correcto. No dejamos la solicitud en una agenda vacía ni la compartimos fuera del servicio."
        };
  const resolvedIntroEyebrow = introEyebrow ?? copy.introEyebrow;
  const resolvedIntroText = introText ?? copy.introText;
  const resolvedExpectationText = expectationText ?? copy.expectationText;
  const resolvedSubmitLabel = submitLabel ?? copy.submitLabel;
  const resolvedSuccessTitle = successTitle ?? copy.successTitle;
  const resolvedSuccessActions = successActions ?? copy.successActions;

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
    schema,
    fieldOrder: ["name", "email", "company", "timezone", "availability", "notes", "privacyConsent"],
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
      </div>
      <FormRuntimeMetadataFields source={source} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="call-request-name">
            {copy.nameLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("call-request-name-help", getFieldError("name") ? "call-request-name-error" : undefined)}
            aria-invalid={Boolean(getFieldError("name"))}
            autoComplete="name"
            disabled={isFormDisabled}
            id="call-request-name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder={copy.namePlaceholder}
            required
          />
          <PublicFormFieldHint id="call-request-name-help">
            {copy.nameHint}
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="call-request-name-error"
            message={getFieldError("name")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="call-request-email">
            {copy.emailLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("call-request-email-help", getFieldError("email") ? "call-request-email-error" : undefined)}
            aria-invalid={Boolean(getFieldError("email"))}
            autoComplete="email"
            disabled={isFormDisabled}
            id="call-request-email"
            name="email"
            onChange={() => clearFieldError("email")}
            placeholder={copy.emailPlaceholder}
            required
            type="email"
          />
          <PublicFormFieldHint id="call-request-email-help">
            {copy.emailHint}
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
            {copy.companyLabel}
          </label>
          <Input
            aria-describedby={mergeDescribedBy("call-request-company-help", getFieldError("company") ? "call-request-company-error" : undefined)}
            aria-invalid={Boolean(getFieldError("company"))}
            autoComplete="organization"
            disabled={isFormDisabled}
            id="call-request-company"
            name="company"
            onChange={() => clearFieldError("company")}
            placeholder={copy.companyPlaceholder}
          />
          <PublicFormFieldHint id="call-request-company-help">
            {copy.companyHint}
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="call-request-company-error"
            message={getFieldError("company")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="call-request-timezone">
            {copy.timezoneLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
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
            {copy.timezoneHint}
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="call-request-timezone-error"
            message={getFieldError("timezone")}
          />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="call-request-availability">
          {copy.availabilityLabel} <span aria-hidden="true">*</span>
          <span className="sr-only">{requiredText}</span>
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
          placeholder={copy.availabilityPlaceholder}
          required
        />
        <PublicFormFieldHint id="call-request-availability-help">
          {copy.availabilityHint}
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="call-request-availability-error"
          message={getFieldError("availability")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="call-request-notes">
          {copy.notesLabel} <span aria-hidden="true">*</span>
          <span className="sr-only">{requiredText}</span>
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("call-request-notes-help", getFieldError("notes") ? "call-request-notes-error" : undefined)}
          aria-invalid={Boolean(getFieldError("notes"))}
          disabled={isFormDisabled}
          id="call-request-notes"
          name="notes"
          onChange={() => clearFieldError("notes")}
          placeholder={copy.notesPlaceholder}
          required
        />
        <PublicFormFieldHint id="call-request-notes-help">
          {copy.notesHint}
        </PublicFormFieldHint>
        <PublicFormFieldError id="call-request-notes-error" message={getFieldError("notes")} />
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          {copy.nextStep}
        </p>
        <p className="text-sm leading-7 text-white/72">{resolvedExpectationText}</p>
      </div>
      <PublicFormConsentField
        checkboxId="call-request-privacy-consent"
        disabled={isFormDisabled}
        error={getFieldError("privacyConsent")}
        errorId="call-request-privacy-consent-error"
        helpId="call-request-privacy-consent-help"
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
                    document.getElementById("call-request-name")?.focus();
                  });
                }
              }
            : undefined
        }
        state={displayState}
        statusRef={statusRef}
        successTitle={resolvedSuccessTitle}
      />
      <SubmitCallRequestButton
        busyLabel={copy.busyLabel}
        isBusy={isSubmitting}
        isLocked={isSubmissionLocked}
        label={resolvedSubmitLabel}
        lockedLabel={copy.lockedLabel}
      />
    </form>
  );
}
