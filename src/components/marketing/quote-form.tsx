"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState, useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";

import { useLocale } from "@/components/i18n/locale-provider";
import { usePublicForm } from "@/hooks/use-public-form";
import { submitQuoteAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { siteConfig } from "@/lib/constants/site";
import { getPublicFormUiCopy } from "@/lib/i18n/public-forms";
import type { QuoteReferenceContext } from "@/lib/marketing/quote-entry-context";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";
import { getWhatsAppCta } from "@/lib/marketing/whatsapp";
import { uploadInputAccept } from "@/lib/security/upload-policy";
import { getQuoteSchema } from "@/lib/validation/forms";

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

function SubmitQuoteButton({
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

type QuoteFieldName =
  | "name"
  | "email"
  | "phone"
  | "company"
  | "projectType"
  | "budgetRange"
  | "timeline"
  | "objectives"
  | "references"
  | "privacyConsent";

type QuoteDraftDefaults = Partial<Record<QuoteFieldName, string>>;

export function QuoteForm({
  budgetRangeDefaultValue,
  defaultServiceId,
  draftStorageKey,
  introEyebrow,
  introText,
  objectivesPlaceholder,
  objectivesDefaultValue,
  projectTypeDefaultValue,
  referencesPlaceholder,
  referencesDefaultValue,
  expectationText,
  source = "main_contract",
  submitLabel,
  successTitle,
  timelineDefaultValue,
  quoteReference = null,
  successActions
}: {
  budgetRangeDefaultValue?: string;
  defaultServiceId?: string;
  draftStorageKey?: string;
  introEyebrow?: string;
  introText?: string;
  objectivesPlaceholder?: string;
  objectivesDefaultValue?: string;
  projectTypeDefaultValue?: string;
  referencesPlaceholder?: string;
  referencesDefaultValue?: string;
  expectationText?: string;
  source?: string;
  submitLabel?: string;
  successTitle?: string;
  timelineDefaultValue?: string;
  quoteReference?: QuoteReferenceContext;
  successActions?: FormActionLink[];
}) {
  const { locale } = useLocale();
  const formCopy = getPublicFormUiCopy(locale);
  const whatsappCta = getWhatsAppCta(locale);
  const schema = useMemo(() => getQuoteSchema(locale), [locale]);
  const replyWindow = getPublicReplyWindowWithTimezone(locale);
  const requiredText = locale === "en" ? " required" : " obligatorio";
  const copy =
    locale === "en"
      ? {
          attachmentsHint:
            "Optional. Up to 5 MB per file. We allow PDF, Office, CSV, TXT, ZIP, and PNG/JPG/WEBP.",
          attachmentsLabel: "Attach brief, logos, or references",
          budgetHint:
            "Required. It can be approximate; it helps us frame scope and the next step.",
          budgetLabel: "Budget range",
          budgetPlaceholder: "Budget range",
          busyLabel: formCopy.sending,
          companyHint:
            "Optional. Add the brand, studio, or business to give the proposal more context.",
          companyLabel: "Company / studio",
          companyPlaceholder: "Company / studio",
          draftRecovered: "Recovered context",
          draftRecoveredBody:
            "We brought the previous summary into this brief without exposing it in the URL. Review it, complete anything missing, and send it when ready.",
          emailHint:
            "Required. We will send the initial assessment and any clarification before the proposal here.",
          emailLabel: "Work email",
          emailPlaceholder: "Work email",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          expectationText: `Reply by email ${replyWindow}. You will receive an initial assessment, a specific clarification, or the recommended next step before we close the proposal.`,
          introEyebrow: "Commercial brief",
          introText:
            "The clearer the scope, sector, and references are, the more precise the proposal will be.",
          invalidFormMessage: "Review the marked fields before sending again.",
          lockedLabel: "Brief recorded",
          nameHint:
            "Required. Use the name of the person who will review the proposal and reply by email.",
          nameLabel: "Name",
          namePlaceholder: "Name",
          nextStep: formCopy.nextStep,
          objectivesHint:
            "Required. Explain the goal, scope, audience, and expected outcome so the assessment is useful.",
          objectivesLabel: "Goal and scope",
          objectivesPlaceholder: "Goals, context, differentiators, and references.",
          phoneHint:
            "Optional. Useful if you would rather not depend only on email for a quick clarification.",
          phoneLabel: "Phone",
          phonePlaceholder: "Phone",
          projectTypeHint:
            "Required. Summarise the type of website or system you want us to assess.",
          projectTypeLabel: "Project type",
          projectTypePlaceholder: "Project type",
          referencesHint:
            "Optional. Share links, visual references, or materials already available to speed up the proposal.",
          referencesLabel: "References or materials",
          referencesPlaceholder: "Visual references, links, or additional notes.",
          submitLabel: "Request proposal",
          successActions: [
            { href: "/process", label: "View process", variant: "secondary" },
            { href: "/faq", label: "View FAQ", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Brief received",
          timelineHint:
            "Optional. Add a target date, campaign, or launch window if the project has one.",
          timelineLabel: "Estimated timing",
          timelinePlaceholder: "Estimated timing",
          inlineActionLabel: formCopy.sendAnotherBrief,
          privacyText:
            "We will use this brief to assess scope, references, and the right next step. Only the studio will access it to reply with a useful proposal or clarification."
        }
      : {
          attachmentsHint:
            "Opcional. Hasta 5 MB por archivo. Permitimos PDF, Office, CSV, TXT, ZIP y PNG/JPG/WEBP.",
          attachmentsLabel: "Adjunta briefing, logos o referencias",
          budgetHint:
            "Obligatorio. Puede ser orientativo; nos ayuda a ajustar alcance y siguiente paso.",
          budgetLabel: "Rango de presupuesto",
          budgetPlaceholder: "Rango de presupuesto",
          busyLabel: formCopy.sending,
          companyHint:
            "Opcional. Indica la marca, estudio o negocio para contextualizar mejor la propuesta.",
          companyLabel: "Empresa / estudio",
          companyPlaceholder: "Empresa / estudio",
          draftRecovered: "Contexto recuperado",
          draftRecoveredBody:
            "Hemos traído el resumen previo a este briefing sin exponerlo en la URL. Revísalo, completa lo que falte y envíalo cuando quieras.",
          emailHint:
            "Obligatorio. Enviaremos aquí la valoración inicial y cualquier aclaración previa a la propuesta.",
          emailLabel: "Email profesional",
          emailPlaceholder: "Email profesional",
          errorActions: [
            { href: whatsappCta.href, label: formCopy.openWhatsApp, variant: "secondary" },
            { href: `mailto:${siteConfig.email}`, label: formCopy.writeByEmail, variant: "ghost" }
          ] satisfies FormActionLink[],
          expectationText: `Respuesta por email ${replyWindow}. Recibirás una valoración inicial, una aclaración concreta o la recomendación del siguiente paso antes de cerrar propuesta.`,
          introEyebrow: "Briefing comercial",
          introText:
            "Cuanto más claro sea el alcance, el sector y las referencias, más precisa será la propuesta.",
          invalidFormMessage: "Revisa los campos marcados antes de volver a enviar.",
          lockedLabel: "Briefing registrado",
          nameHint:
            "Obligatorio. Usa el nombre de quien revisará la propuesta y podrá responder por email.",
          nameLabel: "Nombre",
          namePlaceholder: "Nombre",
          nextStep: formCopy.nextStep,
          objectivesHint:
            "Obligatorio. Explica objetivo, alcance, público y resultado esperado para que la valoración sea útil.",
          objectivesLabel: "Objetivo y alcance",
          objectivesPlaceholder: "Objetivos, contexto, diferenciales y referencias.",
          phoneHint:
            "Opcional. Útil si prefieres que una aclaración rápida no dependa solo del email.",
          phoneLabel: "Teléfono",
          phonePlaceholder: "Teléfono",
          projectTypeHint:
            "Obligatorio. Resume el tipo de web o sistema que quieres valorar.",
          projectTypeLabel: "Tipo de proyecto",
          projectTypePlaceholder: "Tipo de proyecto",
          referencesHint:
            "Opcional. Comparte enlaces, referencias visuales o materiales ya disponibles para acelerar la propuesta.",
          referencesLabel: "Referencias o materiales",
          referencesPlaceholder: "Referencias visuales, links o notas adicionales.",
          submitLabel: "Solicitar propuesta",
          successActions: [
            { href: "/process", label: "Ver proceso", variant: "secondary" },
            { href: "/faq", label: "Ver FAQ", variant: "ghost" }
          ] satisfies FormActionLink[],
          successTitle: "Briefing recibido",
          timelineHint:
            "Opcional. Indica si el proyecto tiene una fecha objetivo, campaña o ventana de lanzamiento.",
          timelineLabel: "Timing estimado",
          timelinePlaceholder: "Timing estimado",
          inlineActionLabel: formCopy.sendAnotherBrief,
          privacyText:
            "Usaremos este briefing para valorar alcance, referencias y siguiente paso. Solo lo comparte el estudio para responderte con una propuesta o aclaración útil."
        };
  const resolvedIntroEyebrow = introEyebrow ?? copy.introEyebrow;
  const resolvedIntroText = introText ?? copy.introText;
  const resolvedObjectivesPlaceholder =
    objectivesPlaceholder ?? copy.objectivesPlaceholder;
  const resolvedReferencesPlaceholder =
    referencesPlaceholder ?? copy.referencesPlaceholder;
  const resolvedExpectationText = expectationText ?? copy.expectationText;
  const resolvedSubmitLabel = submitLabel ?? copy.submitLabel;
  const resolvedSuccessTitle = successTitle ?? copy.successTitle;
  const resolvedSuccessActions = successActions ?? copy.successActions;

  const [state, formAction] = useActionState(submitQuoteAction, idleActionState);
  const [draftDefaults, setDraftDefaults] = useState<QuoteDraftDefaults>({});
  const [formInstanceKey, setFormInstanceKey] = useState(0);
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
  } = usePublicForm<QuoteFieldName>({
    state,
    schema,
    fieldOrder: [
      "name",
      "email",
      "phone",
      "company",
      "projectType",
      "budgetRange",
      "timeline",
      "objectives",
      "references",
      "privacyConsent"
    ],
    successPersistenceKey: "velnori:quote-submitted",
    invalidFormMessage: copy.invalidFormMessage
  });
  const statusMessage = displayMessage;
  const hasDraftContext = Boolean(
    draftDefaults.name ||
      draftDefaults.email ||
      draftDefaults.company ||
      draftDefaults.objectives
  );
  const isFormDisabled = isSubmitting;

  useEffect(() => {
    if (!draftStorageKey) {
      return;
    }

    try {
      const rawDraft = window.sessionStorage.getItem(draftStorageKey);

      if (!rawDraft) {
        setDraftDefaults({});
        return;
      }

      const parsedDraft = JSON.parse(rawDraft) as Record<string, unknown>;

      setDraftDefaults({
        budgetRange:
          typeof parsedDraft.budgetRange === "string" ? parsedDraft.budgetRange : undefined,
        company: typeof parsedDraft.company === "string" ? parsedDraft.company : undefined,
        email: typeof parsedDraft.email === "string" ? parsedDraft.email : undefined,
        name: typeof parsedDraft.name === "string" ? parsedDraft.name : undefined,
        objectives:
          typeof parsedDraft.objectives === "string" ? parsedDraft.objectives : undefined,
        phone: typeof parsedDraft.phone === "string" ? parsedDraft.phone : undefined,
        projectType:
          typeof parsedDraft.projectType === "string" ? parsedDraft.projectType : undefined,
        references:
          typeof parsedDraft.references === "string" ? parsedDraft.references : undefined,
        timeline: typeof parsedDraft.timeline === "string" ? parsedDraft.timeline : undefined
      });
      setFormInstanceKey((current) => current + 1);
    } catch {
      setDraftDefaults({});
    }
  }, [draftStorageKey]);

  useEffect(() => {
    if (state.status !== "success" || !draftStorageKey) {
      return;
    }

    window.sessionStorage.removeItem(draftStorageKey);
    setDraftDefaults({});
    setFormInstanceKey((current) => current + 1);
  }, [draftStorageKey, state.status]);

  return (
    <form
      action={formAction}
      aria-busy={isSubmitting}
      className="dark-form-panel space-y-5"
      key={formInstanceKey}
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);

        console.info("[quote-form] submitting", {
          flowSource: source,
          payload: {
            email: String(formData.get("email") ?? ""),
            company: String(formData.get("company") ?? ""),
            projectType: String(formData.get("projectType") ?? ""),
            budgetRange: String(formData.get("budgetRange") ?? ""),
            serviceId: String(formData.get("serviceId") ?? ""),
            quoteReferenceType: String(formData.get("quoteReferenceType") ?? ""),
            quoteReferenceSlug: String(formData.get("quoteReferenceSlug") ?? ""),
            originQuery: String(formData.get("originQuery") ?? "")
          }
        });

        handleSubmit(event);
      }}
      ref={formRef}
    >
      <div className="border-b border-white/10 pb-5">
        <p className="subtle-kicker">{resolvedIntroEyebrow}</p>
        <p className="mt-3 max-w-[36rem] text-sm leading-7 text-white/72">
          {resolvedIntroText}
        </p>
        {hasDraftContext ? (
          <div className="mt-4 rounded-[20px] border border-[#6fc8da]/18 bg-[#159db0]/10 px-4 py-4 text-sm leading-7 text-[#9fe4ee]">
            <p className="text-[11px] uppercase tracking-[0.24em]">{copy.draftRecovered}</p>
            <p className="mt-2">
              {copy.draftRecoveredBody}
            </p>
          </div>
        ) : null}
      </div>
      <FormRuntimeMetadataFields source={source} />
      {defaultServiceId ? <input name="serviceId" type="hidden" value={defaultServiceId} /> : null}
      {quoteReference ? <input name="quoteReferenceType" type="hidden" value={quoteReference.type} /> : null}
      {quoteReference ? <input name="quoteReferenceSlug" type="hidden" value={quoteReference.slug} /> : null}
      {quoteReference?.label ? <input name="quoteReferenceLabel" type="hidden" value={quoteReference.label} /> : null}
      {quoteReference?.sectorSlug ? <input name="quoteReferenceSector" type="hidden" value={quoteReference.sectorSlug} /> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="quote-name">
            {copy.nameLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("quote-name-help", getFieldError("name") ? "quote-name-error" : undefined)}
            aria-invalid={Boolean(getFieldError("name"))}
            autoComplete="name"
            defaultValue={draftDefaults.name}
            disabled={isFormDisabled}
            id="quote-name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder={copy.namePlaceholder}
            required
          />
          <PublicFormFieldHint id="quote-name-help">
            {copy.nameHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-name-error" message={getFieldError("name")} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-email">
            {copy.emailLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={mergeDescribedBy("quote-email-help", getFieldError("email") ? "quote-email-error" : undefined)}
            aria-invalid={Boolean(getFieldError("email"))}
            autoComplete="email"
            defaultValue={draftDefaults.email}
            disabled={isFormDisabled}
            id="quote-email"
            name="email"
            onChange={() => clearFieldError("email")}
            placeholder={copy.emailPlaceholder}
            required
            type="email"
          />
          <PublicFormFieldHint id="quote-email-help">
            {copy.emailHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-email-error" message={getFieldError("email")} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="quote-phone">
            {copy.phoneLabel}
          </label>
          <Input
            aria-describedby={mergeDescribedBy("quote-phone-help", getFieldError("phone") ? "quote-phone-error" : undefined)}
            aria-invalid={Boolean(getFieldError("phone"))}
            autoComplete="tel"
            defaultValue={draftDefaults.phone}
            disabled={isFormDisabled}
            id="quote-phone"
            name="phone"
            onChange={() => clearFieldError("phone")}
            placeholder={copy.phonePlaceholder}
          />
          <PublicFormFieldHint id="quote-phone-help">
            {copy.phoneHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-phone-error" message={getFieldError("phone")} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-company">
            {copy.companyLabel}
          </label>
          <Input
            aria-describedby={mergeDescribedBy("quote-company-help", getFieldError("company") ? "quote-company-error" : undefined)}
            aria-invalid={Boolean(getFieldError("company"))}
            autoComplete="organization"
            defaultValue={draftDefaults.company}
            disabled={isFormDisabled}
            id="quote-company"
            name="company"
            onChange={() => clearFieldError("company")}
            placeholder={copy.companyPlaceholder}
          />
          <PublicFormFieldHint id="quote-company-help">
            {copy.companyHint}
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-company-error" message={getFieldError("company")} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="quote-project-type">
            {copy.projectTypeLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={
              mergeDescribedBy(
                "quote-project-type-help",
                getFieldError("projectType") ? "quote-project-type-error" : undefined
              )
            }
            aria-invalid={Boolean(getFieldError("projectType"))}
            defaultValue={draftDefaults.projectType ?? projectTypeDefaultValue}
            disabled={isFormDisabled}
            id="quote-project-type"
            name="projectType"
            onChange={() => clearFieldError("projectType")}
            placeholder={copy.projectTypePlaceholder}
            required
          />
          <PublicFormFieldHint id="quote-project-type-help">
            {copy.projectTypeHint}
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="quote-project-type-error"
            message={getFieldError("projectType")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-budget-range">
            {copy.budgetLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">{requiredText}</span>
          </label>
          <Input
            aria-describedby={
              mergeDescribedBy(
                "quote-budget-range-help",
                getFieldError("budgetRange") ? "quote-budget-range-error" : undefined
              )
            }
            aria-invalid={Boolean(getFieldError("budgetRange"))}
            defaultValue={draftDefaults.budgetRange ?? budgetRangeDefaultValue}
            disabled={isFormDisabled}
            id="quote-budget-range"
            name="budgetRange"
            onChange={() => clearFieldError("budgetRange")}
            placeholder={copy.budgetPlaceholder}
            required
          />
          <PublicFormFieldHint id="quote-budget-range-help">
            {copy.budgetHint}
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="quote-budget-range-error"
            message={getFieldError("budgetRange")}
          />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="quote-timeline">
          {copy.timelineLabel}
        </label>
        <Input
          aria-describedby={mergeDescribedBy("quote-timeline-help", getFieldError("timeline") ? "quote-timeline-error" : undefined)}
          aria-invalid={Boolean(getFieldError("timeline"))}
          defaultValue={draftDefaults.timeline ?? timelineDefaultValue}
          disabled={isFormDisabled}
          id="quote-timeline"
          name="timeline"
          onChange={() => clearFieldError("timeline")}
          placeholder={copy.timelinePlaceholder}
        />
        <PublicFormFieldHint id="quote-timeline-help">
          {copy.timelineHint}
        </PublicFormFieldHint>
        <PublicFormFieldError id="quote-timeline-error" message={getFieldError("timeline")} />
      </div>
      <div>
        <label className="field-label" htmlFor="quote-objectives">
          {copy.objectivesLabel} <span aria-hidden="true">*</span>
          <span className="sr-only">{requiredText}</span>
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("quote-objectives-help", getFieldError("objectives") ? "quote-objectives-error" : undefined)}
          aria-invalid={Boolean(getFieldError("objectives"))}
          defaultValue={draftDefaults.objectives ?? objectivesDefaultValue}
          disabled={isFormDisabled}
          id="quote-objectives"
          name="objectives"
          onChange={() => clearFieldError("objectives")}
          placeholder={resolvedObjectivesPlaceholder}
          required
        />
        <PublicFormFieldHint id="quote-objectives-help">
          {copy.objectivesHint}
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="quote-objectives-error"
          message={getFieldError("objectives")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="quote-references">
          {copy.referencesLabel}
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("quote-references-help", getFieldError("references") ? "quote-references-error" : undefined)}
          aria-invalid={Boolean(getFieldError("references"))}
          defaultValue={draftDefaults.references ?? referencesDefaultValue}
          disabled={isFormDisabled}
          id="quote-references"
          name="references"
          onChange={() => clearFieldError("references")}
          placeholder={resolvedReferencesPlaceholder}
        />
        <PublicFormFieldHint id="quote-references-help">
          {copy.referencesHint}
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="quote-references-error"
          message={getFieldError("references")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="attachments">
          {copy.attachmentsLabel}
        </label>
        <input
          accept={uploadInputAccept}
          aria-describedby="quote-attachments-help"
          className="input-base h-auto py-3 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:uppercase file:tracking-[0.2em] file:text-white/72"
          disabled={isFormDisabled}
          id="attachments"
          multiple
          name="attachments"
          type="file"
        />
        <PublicFormFieldHint id="quote-attachments-help">
          {copy.attachmentsHint}
        </PublicFormFieldHint>
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          {copy.nextStep}
        </p>
        <p className="text-sm leading-7 text-white/72">{resolvedExpectationText}</p>
      </div>
      <PublicFormConsentField
        checkboxId="quote-privacy-consent"
        disabled={isFormDisabled}
        error={getFieldError("privacyConsent")}
        errorId="quote-privacy-consent-error"
        helpId="quote-privacy-consent-help"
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
                    document.getElementById("quote-name")?.focus();
                  });
                }
              }
            : undefined
        }
        state={displayState}
        statusRef={statusRef}
        successTitle={resolvedSuccessTitle}
      />
      <SubmitQuoteButton
        busyLabel={copy.busyLabel}
        isBusy={isSubmitting}
        isLocked={isSubmissionLocked}
        label={resolvedSubmitLabel}
        lockedLabel={copy.lockedLabel}
      />
    </form>
  );
}
