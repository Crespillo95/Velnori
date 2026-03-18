"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { usePublicForm } from "@/hooks/use-public-form";
import { sendContactAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { uploadInputAccept } from "@/lib/security/upload-policy";
import { contactSchema } from "@/lib/validation/forms";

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
      {pending || isBusy ? "Enviando..." : isLocked ? "Consulta registrada" : label}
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
  introEyebrow = "Mensaje directo",
  introText = "Cuéntanos qué necesitas, qué tipo de negocio tienes y qué objetivo debería resolver la web.",
  messageLabel = "Mensaje",
  messagePlaceholder = "Cuéntame contexto, objetivos y timing.",
  expectationText = "Respuesta por email en el siguiente tramo laborable. Si conviene otra vía, te diremos si es mejor pasar a propuesta o a llamada.",
  submitLabel = "Enviar mensaje",
  successTitle = "Consulta enviada",
  successActions = [
    { href: "/quote", label: "Pedir propuesta", variant: "secondary" },
    { href: "/faq", label: "Ver FAQ", variant: "ghost" }
  ],
  source = "contact-page",
  showAttachments = true,
  showPrivacyNotice = true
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
}) {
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
    schema: contactSchema,
    fieldOrder: ["name", "email", "phone", "subject", "message", "privacyConsent"],
    successPersistenceKey: "velnori:contact-submitted"
  });
  const statusMessage = displayMessage;
  const nameError = getFieldError("name");
  const emailError = getFieldError("email");
  const phoneError = getFieldError("phone");
  const subjectError = getFieldError("subject");
  const messageError = getFieldError("message");
  const privacyConsentError = getFieldError("privacyConsent");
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
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            Nombre <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("contact-name-help", nameError ? "contact-name-error" : undefined)}
            aria-invalid={Boolean(nameError)}
            autoComplete="name"
            disabled={isFormDisabled}
            id="name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder="Tu nombre"
            required
          />
          <PublicFormFieldHint id="contact-name-help">
            Obligatorio. Usa el nombre de la persona que recibirá la respuesta.
          </PublicFormFieldHint>
          <PublicFormFieldError id="contact-name-error" message={nameError} />
        </div>
        <div>
          <label className="field-label" htmlFor="email">
            Email <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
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
            Obligatorio. Aquí te enviaremos la respuesta y el siguiente paso recomendado.
          </PublicFormFieldHint>
          <PublicFormFieldError id="contact-email-error" message={emailError} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="phone">
            Teléfono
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
            Opcional. Añádelo solo si quieres que te propongamos una llamada.
          </PublicFormFieldHint>
          <PublicFormFieldError id="contact-phone-error" message={phoneError} />
        </div>
        {hideSubject ? (
          <input name="subject" type="hidden" value={defaultSubject ?? "Mensaje desde la web"} />
        ) : (
          <div>
            <label className="field-label" htmlFor="subject">
              Asunto <span aria-hidden="true">*</span>
              <span className="sr-only"> obligatorio</span>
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
              placeholder="Necesito una web corporativa"
              required
            />
            <PublicFormFieldHint id="contact-subject-help">
              Obligatorio. Resume el motivo principal del mensaje en una sola línea.
            </PublicFormFieldHint>
            <PublicFormFieldError id="contact-subject-error" message={subjectError} />
          </div>
        )}
      </div>
      <div>
        <label className="field-label" htmlFor="message">
          {messageLabel} <span aria-hidden="true">*</span>
          <span className="sr-only"> obligatorio</span>
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("contact-message-help", messageError ? "contact-message-error" : undefined)}
          aria-invalid={Boolean(messageError)}
          defaultValue={defaultMessage}
          disabled={isFormDisabled}
          id="message"
          name="message"
          onChange={() => clearFieldError("message")}
          placeholder={messagePlaceholder}
          required
        />
        <PublicFormFieldHint id="contact-message-help">
          Obligatorio. Incluye negocio, necesidad y cualquier plazo o referencia que ayude a orientar la respuesta.
        </PublicFormFieldHint>
        <PublicFormFieldError id="contact-message-error" message={messageError} />
      </div>
      {showAttachments ? (
        <div>
          <label className="field-label" htmlFor="attachments">
            Adjuntos opcionales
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
            Opcional. Hasta 5 MB por archivo. Permitimos PDF, Office, CSV, TXT, ZIP y PNG/JPG/WEBP.
          </PublicFormFieldHint>
        </div>
      ) : null}
      <FormRuntimeMetadataFields source={source} />
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          Qué pasa después
        </p>
        <p className="text-sm leading-7 text-white/72">{expectationText}</p>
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
        actions={successActions}
        message={statusMessage}
        inlineAction={
          isSubmissionLocked
            ? {
                label: "Enviar otra consulta",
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
        successTitle={successTitle}
      />
      <SubmitButton isBusy={isSubmitting} isLocked={isSubmissionLocked} label={submitLabel} />
    </form>
  );
}
