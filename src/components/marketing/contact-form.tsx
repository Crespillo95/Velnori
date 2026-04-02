"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState, useMemo } from "react";
import { useFormStatus } from "react-dom";

import { useLocale } from "@/components/i18n/locale-provider";
import { usePublicForm } from "@/hooks/use-public-form";
import { sendContactAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { siteConfig } from "@/lib/constants/site";
import { getPublicFormUiCopy } from "@/lib/i18n/public-forms";
import type {
  QuoteFlowSource,
  QuoteReferenceContext
} from "@/lib/marketing/quote-entry-context";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";
import { getWhatsAppCta } from "@/lib/marketing/whatsapp";
import { uploadInputAccept } from "@/lib/security/upload-policy";
import { getContactSchema } from "@/lib/validation/forms";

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

function SubmitButton({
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

type ContactFieldName =
  | "name"
  | "email"
  | "phone"
  | "subject"
  | "message"
  | "privacyConsent";

export function ContactForm({
  defaultSubject,
  defaultMessage,
  hideSubject = false,
  introEyebrow,
  introText,
  messageLabel,
  messagePlaceholder,
  expectationText,
  submitLabel,
  successTitle,
  successActions,
  source = "contact-page",
  showAttachments = true,
  showPrivacyNotice = true,
  proposalMode = false,
  proposalFlowSource = "main_contract",
  quoteReference = null
}: {
  defaultSubject?: string;
  defaultMessage?: string;
  hideSubject?: boolean;
  introEyebrow?: string;
  introText?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  expectationText?: string;
  submitLabel?: string;
  successTitle?: string;
  successActions?: FormActionLink[];
  source?: string;
  showAttachments?: boolean;
  showPrivacyNotice?: boolean;
  proposalMode?: boolean;
  proposalFlowSource?: QuoteFlowSource;
  quoteReference?: QuoteReferenceContext;
}) {
  const { locale } = useLocale();
  const formCopy = getPublicFormUiCopy(locale);
  const whatsappCta = getWhatsAppCta(locale);
  const schema = useMemo(() => getContactSchema(locale), [locale]);
  const replyWindow = getPublicReplyWindowWithTimezone(locale);
  const requiredText = locale === "en" ? " required" : " obligatorio";
  const copy =
    locale === "en"
      ? {
          busyLabel: formCopy.sending,
          defaultSubject: "Message from the website",
          emailHint:
            "Required. We will send the reply and the recommended next step here.",
          emailLabel: "Email",
          expectationText: `Reply by email ${replyWindow}. If another route fits better, we will tell you whether to move to a proposal or a call.`,
          fieldReview: "Review the marked fields before sending again.",
          introEyebrow: "Direct message",
          introText:
            "Tell us what you need, what kind of business you run, and what the website should help solve.",
          lockedLabel: "Enquiry recorded",
          messageHint:
            "Required. Include the business, the need, and any deadline or reference that helps us shape the reply.",
          messageLabel: "Message",
          messagePlaceholder: "Tell us about the context, goals, and timing.",
          nameHint:
            "Required. Use the name of the person who should receive the reply.",
          nameLabel: "Name",
          namePlaceholder: "Your name",
          nextStep: formCopy.nextStep,
          phoneHint:
            "Optional. Add it only if you want us to suggest a call.",
          phoneLabel: "Phone",
          subjectHint:
            "Required. Summarise the main reason for your message in one line.",
          subjectLabel: "Subject",
          subjectPlaceholder: "I need a corporate website",
          submitLabel: "Send enquiry",
          successActions: [
            { href: "/quote", label: "Request proposal", variant: "secondary" },
            { href: "/faq", label: "View FAQ", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Enquiry sent",
          attachmentsLabel: "Optional attachments",
          attachmentsHint:
            "Optional. Up to 5 MB per file. We allow PDF, Office, CSV, TXT, ZIP, and PNG/JPG/WEBP.",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          inlineActionLabel: formCopy.sendAnotherContact,
          invalidFormMessage: "Review the marked fields before sending again."
        }
      : {
          busyLabel: formCopy.sending,
          defaultSubject: "Mensaje desde la web",
          emailHint:
            "Obligatorio. Aquí te enviaremos la respuesta y el siguiente paso recomendado.",
          emailLabel: "Email",
          expectationText: `Respuesta por email ${replyWindow}. Si conviene otra vía, te diremos si es mejor pasar a propuesta o a llamada.`,
          fieldReview: "Revisa los campos marcados antes de volver a enviar.",
          introEyebrow: "Mensaje directo",
          introText:
            "Cuéntanos qué necesitas, qué tipo de negocio tienes y qué objetivo debería resolver la web.",
          lockedLabel: "Consulta registrada",
          messageHint:
            "Obligatorio. Incluye negocio, necesidad y cualquier plazo o referencia que ayude a orientar la respuesta.",
          messageLabel: "Mensaje",
          messagePlaceholder: "Cuéntame contexto, objetivos y timing.",
          nameHint:
            "Obligatorio. Usa el nombre de la persona que recibirá la respuesta.",
          nameLabel: "Nombre",
          namePlaceholder: "Tu nombre",
          nextStep: formCopy.nextStep,
          phoneHint:
            "Opcional. Añádelo solo si quieres que te propongamos una llamada.",
          phoneLabel: "Teléfono",
          subjectHint:
            "Obligatorio. Resume el motivo principal del mensaje en una sola línea.",
          subjectLabel: "Asunto",
          subjectPlaceholder: "Necesito una web corporativa",
          submitLabel: "Enviar mensaje",
          successActions: [
            { href: "/quote", label: "Pedir propuesta", variant: "secondary" },
            { href: "/faq", label: "Ver FAQ", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Consulta enviada",
          attachmentsLabel: "Adjuntos opcionales",
          attachmentsHint:
            "Opcional. Hasta 5 MB por archivo. Permitimos PDF, Office, CSV, TXT, ZIP y PNG/JPG/WEBP.",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          inlineActionLabel: formCopy.sendAnotherContact,
          invalidFormMessage: "Revisa los campos marcados antes de volver a enviar."
        };
  const resolvedIntroEyebrow = introEyebrow ?? copy.introEyebrow;
  const resolvedIntroText = introText ?? copy.introText;
  const resolvedMessageLabel = messageLabel ?? copy.messageLabel;
  const resolvedMessagePlaceholder = messagePlaceholder ?? copy.messagePlaceholder;
  const resolvedExpectationText = expectationText ?? copy.expectationText;
  const resolvedSubmitLabel = submitLabel ?? copy.submitLabel;
  const resolvedSuccessTitle = successTitle ?? copy.successTitle;
  const resolvedSuccessActions = successActions ?? copy.successActions;

  const [state, formAction] = useActionState(sendContactAction, idleActionState);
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
  } = usePublicForm<ContactFieldName>({
    state,
    schema,
    fieldOrder: ["name", "email", "phone", "subject", "message", "privacyConsent"],
    successPersistenceKey: "velnori:contact-submitted",
    invalidFormMessage: copy.invalidFormMessage
  });
  const statusMessage = displayMessage;
  const nameError = getFieldError("name");
  const emailError = getFieldError("email");
  const phoneError = getFieldError("phone");
  const subjectError = getFieldError("subject");
  const messageError = getFieldError("message");
  const privacyConsentError = getFieldError("privacyConsent");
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
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            {copy.nameLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("contact-name-help", nameError ? "contact-name-error" : undefined)}
            aria-invalid={Boolean(nameError)}
            autoComplete="name"
            disabled={isFormDisabled}
            id="name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder={copy.namePlaceholder}
            required
          />
          <PublicFormFieldHint id="contact-name-help">
            {copy.nameHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="contact-name-error" message={nameError} />
        </div>
        <div>
          <label className="field-label" htmlFor="email">
            {copy.emailLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("contact-email-help", emailError ? "contact-email-error" : undefined)}
            aria-invalid={Boolean(emailError)}
            autoComplete="email"
            disabled={isFormDisabled}
            id="email"
            name="email"
            onChange={() => clearFieldError("email")}
            placeholder="nombre@empresa.com"
            required
            type="email"
          />
          <PublicFormFieldHint id="contact-email-help">
            {copy.emailHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="contact-email-error" message={emailError} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="phone">
            {copy.phoneLabel}
          </label>
          <Input
            aria-describedby={mergeDescribedBy("contact-phone-help", phoneError ? "contact-phone-error" : undefined)}
            aria-invalid={Boolean(phoneError)}
            autoComplete="tel"
            disabled={isFormDisabled}
            id="phone"
            name="phone"
            onChange={() => clearFieldError("phone")}
            placeholder="+34 ..."
          />
          <PublicFormFieldHint id="contact-phone-help">
            {copy.phoneHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="contact-phone-error" message={phoneError} />
        </div>
        {hideSubject ? (
          <input name="subject" type="hidden" value={defaultSubject ?? copy.defaultSubject} />
        ) : (
          <div>
            <label className="field-label" htmlFor="subject">
              {copy.subjectLabel} <span aria-hidden="true">*</span>
              <span className="sr-only">{requiredText}</span>
            </label>
            <Input
              aria-describedby={mergeDescribedBy("contact-subject-help", subjectError ? "contact-subject-error" : undefined)}
              aria-invalid={Boolean(subjectError)}
              autoComplete="organization-title"
              defaultValue={defaultSubject}
              disabled={isFormDisabled}
              id="subject"
              name="subject"
              onChange={() => clearFieldError("subject")}
              placeholder={copy.subjectPlaceholder}
              required
            />
            <PublicFormFieldHint id="contact-subject-help">
              {copy.subjectHint}
            </PublicFormFieldHint>
            <PublicFormFieldError id="contact-subject-error" message={subjectError} />
          </div>
        )}
      </div>
      <div>
        <label className="field-label" htmlFor="message">
          {resolvedMessageLabel} <span aria-hidden="true">*</span>
          <span className="sr-only">{requiredText}</span>
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("contact-message-help", messageError ? "contact-message-error" : undefined)}
          aria-invalid={Boolean(messageError)}
          defaultValue={defaultMessage}
          disabled={isFormDisabled}
          id="message"
          name="message"
          onChange={() => clearFieldError("message")}
          placeholder={resolvedMessagePlaceholder}
          required
        />
        <PublicFormFieldHint id="contact-message-help">
          {copy.messageHint}
        </PublicFormFieldHint>
        <PublicFormFieldError id="contact-message-error" message={messageError} />
      </div>
      {showAttachments ? (
        <div>
          <label className="field-label" htmlFor="attachments">
            {copy.attachmentsLabel}
          </label>
          <input
            accept={uploadInputAccept}
            aria-describedby="contact-attachments-help"
            className="input-base h-auto py-3 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:uppercase file:tracking-[0.2em] file:text-white/72"
            disabled={isFormDisabled}
            id="attachments"
            multiple
            name="attachments"
            type="file"
          />
          <PublicFormFieldHint id="contact-attachments-help">
            {copy.attachmentsHint}
          </PublicFormFieldHint>
        </div>
      ) : null}
      <FormRuntimeMetadataFields source={source} />
      {proposalMode ? <input name="proposalMode" type="hidden" value="1" /> : null}
      {proposalMode ? <input name="flowSource" type="hidden" value={proposalFlowSource} /> : null}
      {proposalMode ? <input name="company" type="hidden" value="-" /> : null}
      {proposalMode ? <input name="projectType" type="hidden" value={defaultSubject ?? ""} /> : null}
      {proposalMode ? <input name="budgetRange" type="hidden" value="0" /> : null}
      {proposalMode ? <input name="timeline" type="hidden" value="" /> : null}
      {proposalMode ? <input name="objectives" type="hidden" value="" /> : null}
      {proposalMode ? <input name="references" type="hidden" value={defaultMessage ?? ""} /> : null}
      {proposalMode ? <input name="serviceId" type="hidden" value="" /> : null}
      {proposalMode && quoteReference ? (
        <input name="quoteReferenceType" type="hidden" value={quoteReference.type} />
      ) : null}
      {proposalMode && quoteReference ? (
        <input name="quoteReferenceSlug" type="hidden" value={quoteReference.slug} />
      ) : null}
      {proposalMode && quoteReference?.label ? (
        <input name="quoteReferenceLabel" type="hidden" value={quoteReference.label} />
      ) : null}
      {proposalMode && quoteReference?.sectorSlug ? (
        <input name="quoteReferenceSector" type="hidden" value={quoteReference.sectorSlug} />
      ) : null}
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          {copy.nextStep}
        </p>
        <p className="text-sm leading-7 text-white/72">{resolvedExpectationText}</p>
      </div>
      <PublicFormConsentField
        checkboxId="contact-privacy-consent"
        disabled={isFormDisabled}
        error={privacyConsentError}
        errorId="contact-privacy-consent-error"
        helpId="contact-privacy-consent-help"
        onChange={() => clearFieldError("privacyConsent")}
      />
      {showPrivacyNotice ? <PublicFormPrivacyNotice /> : null}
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
                    document.getElementById("name")?.focus();
                  });
                }
              }
            : undefined
        }
        state={displayState}
        statusRef={statusRef}
        successTitle={resolvedSuccessTitle}
      />
      <SubmitButton
        busyLabel={copy.busyLabel}
        isBusy={isSubmitting}
        isLocked={isSubmissionLocked}
        label={resolvedSubmitLabel}
        lockedLabel={copy.lockedLabel}
      />
    </form>
  );
}
