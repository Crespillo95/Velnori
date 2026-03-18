"use client";

import type { FormActionLink } from "@/components/marketing/public-form-feedback";
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

import { usePublicForm } from "@/hooks/use-public-form";
import { submitQuoteAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { uploadInputAccept } from "@/lib/security/upload-policy";
import { quoteSchema } from "@/lib/validation/forms";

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
      {pending || isBusy ? "Enviando..." : isLocked ? "Briefing registrado" : label}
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
  defaultServiceId,
  draftStorageKey,
  introEyebrow = "Briefing comercial",
  introText = "Cuanto más claro sea el alcance, el sector y las referencias, más precisa será la propuesta.",
  objectivesPlaceholder = "Objetivos, contexto, diferenciales y referencias.",
  referencesPlaceholder = "Referencias visuales, links o notas adicionales.",
  referencesDefaultValue,
  expectationText = "Respuesta por email en el siguiente tramo laborable. Si falta contexto para valorar bien el caso, te pediremos una aclaración o una llamada antes de cerrar la propuesta.",
  source = "quote-page",
  submitLabel = "Solicitar propuesta",
  successTitle = "Briefing recibido",
  successActions = [
    { href: "/process", label: "Ver proceso", variant: "secondary" },
    { href: "/faq", label: "Ver FAQ", variant: "ghost" }
  ]
}: {
  defaultServiceId?: string;
  draftStorageKey?: string;
  introEyebrow?: string;
  introText?: string;
  objectivesPlaceholder?: string;
  referencesPlaceholder?: string;
  referencesDefaultValue?: string;
  expectationText?: string;
  source?: string;
  submitLabel?: string;
  successTitle?: string;
  successActions?: FormActionLink[];
}) {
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
    schema: quoteSchema,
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
    successPersistenceKey: "velnori:quote-submitted"
  });
  const statusMessage = displayMessage;
  const hasDraftContext = Boolean(
    draftDefaults.name ||
      draftDefaults.email ||
      draftDefaults.company ||
      draftDefaults.objectives
  );
  const isFormDisabled = isSubmitting || isSubmissionLocked;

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
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <div className="border-b border-white/10 pb-5">
        <p className="subtle-kicker">{introEyebrow}</p>
        <p className="mt-3 max-w-[36rem] text-sm leading-7 text-white/72">
          {introText}
        </p>
        {hasDraftContext ? (
          <div className="mt-4 rounded-[20px] border border-[#6fc8da]/18 bg-[#159db0]/10 px-4 py-4 text-sm leading-7 text-[#9fe4ee]">
            <p className="text-[11px] uppercase tracking-[0.24em]">Contexto recuperado</p>
            <p className="mt-2">
              Hemos traído el resumen previo a este briefing sin exponerlo en la URL. Revísalo,
              completa lo que falte y envíalo cuando quieras.
            </p>
          </div>
        ) : null}
      </div>
      <FormRuntimeMetadataFields source={source} />
      {defaultServiceId ? <input name="serviceId" type="hidden" value={defaultServiceId} /> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="quote-name">
            Nombre <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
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
            placeholder="Nombre"
            required
          />
          <PublicFormFieldHint id="quote-name-help">
            Obligatorio. Usa el nombre de quien revisará la propuesta y podrá responder por email.
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-name-error" message={getFieldError("name")} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-email">
            Email profesional <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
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
            placeholder="Email profesional"
            required
            type="email"
          />
          <PublicFormFieldHint id="quote-email-help">
            Obligatorio. Enviaremos aquí la valoración inicial y cualquier aclaración previa a la propuesta.
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-email-error" message={getFieldError("email")} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="quote-phone">
            Teléfono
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
            placeholder="Teléfono"
          />
          <PublicFormFieldHint id="quote-phone-help">
            Opcional. Útil si prefieres que una aclaración rápida no dependa solo del email.
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-phone-error" message={getFieldError("phone")} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-company">
            Empresa / estudio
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
            placeholder="Empresa / estudio"
          />
          <PublicFormFieldHint id="quote-company-help">
            Opcional. Indica la marca, estudio o negocio para contextualizar mejor la propuesta.
          </PublicFormFieldHint>
          <PublicFormFieldError id="quote-company-error" message={getFieldError("company")} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="quote-project-type">
            Tipo de proyecto <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={
              mergeDescribedBy(
                "quote-project-type-help",
                getFieldError("projectType") ? "quote-project-type-error" : undefined
              )
            }
            aria-invalid={Boolean(getFieldError("projectType"))}
            defaultValue={draftDefaults.projectType}
            disabled={isFormDisabled}
            id="quote-project-type"
            name="projectType"
            onChange={() => clearFieldError("projectType")}
            placeholder="Tipo de proyecto"
            required
          />
          <PublicFormFieldHint id="quote-project-type-help">
            Obligatorio. Resume el tipo de web o sistema que quieres valorar.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="quote-project-type-error"
            message={getFieldError("projectType")}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-budget-range">
            Rango de presupuesto <span aria-hidden="true">*</span>
            <span className="sr-only"> obligatorio</span>
          </label>
          <Input
            aria-describedby={
              mergeDescribedBy(
                "quote-budget-range-help",
                getFieldError("budgetRange") ? "quote-budget-range-error" : undefined
              )
            }
            aria-invalid={Boolean(getFieldError("budgetRange"))}
            defaultValue={draftDefaults.budgetRange}
            disabled={isFormDisabled}
            id="quote-budget-range"
            name="budgetRange"
            onChange={() => clearFieldError("budgetRange")}
            placeholder="Rango de presupuesto"
            required
          />
          <PublicFormFieldHint id="quote-budget-range-help">
            Obligatorio. Puede ser orientativo; nos ayuda a ajustar alcance y siguiente paso.
          </PublicFormFieldHint>
          <PublicFormFieldError
            id="quote-budget-range-error"
            message={getFieldError("budgetRange")}
          />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="quote-timeline">
          Timing estimado
        </label>
        <Input
          aria-describedby={mergeDescribedBy("quote-timeline-help", getFieldError("timeline") ? "quote-timeline-error" : undefined)}
          aria-invalid={Boolean(getFieldError("timeline"))}
          defaultValue={draftDefaults.timeline}
          disabled={isFormDisabled}
          id="quote-timeline"
          name="timeline"
          onChange={() => clearFieldError("timeline")}
          placeholder="Timing estimado"
        />
        <PublicFormFieldHint id="quote-timeline-help">
          Opcional. Indica si el proyecto tiene una fecha objetivo, campaña o ventana de lanzamiento.
        </PublicFormFieldHint>
        <PublicFormFieldError id="quote-timeline-error" message={getFieldError("timeline")} />
      </div>
      <div>
        <label className="field-label" htmlFor="quote-objectives">
          Objetivo y alcance <span aria-hidden="true">*</span>
          <span className="sr-only"> obligatorio</span>
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("quote-objectives-help", getFieldError("objectives") ? "quote-objectives-error" : undefined)}
          aria-invalid={Boolean(getFieldError("objectives"))}
          defaultValue={draftDefaults.objectives}
          disabled={isFormDisabled}
          id="quote-objectives"
          name="objectives"
          onChange={() => clearFieldError("objectives")}
          placeholder={objectivesPlaceholder}
          required
        />
        <PublicFormFieldHint id="quote-objectives-help">
          Obligatorio. Explica objetivo, alcance, público y resultado esperado para que la valoración sea útil.
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="quote-objectives-error"
          message={getFieldError("objectives")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="quote-references">
          Referencias o materiales
        </label>
        <Textarea
          aria-describedby={mergeDescribedBy("quote-references-help", getFieldError("references") ? "quote-references-error" : undefined)}
          aria-invalid={Boolean(getFieldError("references"))}
          defaultValue={draftDefaults.references ?? referencesDefaultValue}
          disabled={isFormDisabled}
          id="quote-references"
          name="references"
          onChange={() => clearFieldError("references")}
          placeholder={referencesPlaceholder}
        />
        <PublicFormFieldHint id="quote-references-help">
          Opcional. Comparte enlaces, referencias visuales o materiales ya disponibles para acelerar la propuesta.
        </PublicFormFieldHint>
        <PublicFormFieldError
          id="quote-references-error"
          message={getFieldError("references")}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="attachments">
          Adjunta briefing, logos o referencias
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
          Opcional. Hasta 5 MB por archivo. Permitimos PDF, Office, CSV, TXT, ZIP y PNG/JPG/WEBP.
        </PublicFormFieldHint>
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      <div className="grid gap-3 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">
          Qué pasa después
        </p>
        <p className="text-sm leading-7 text-white/72">{expectationText}</p>
      </div>
      <PublicFormConsentField
        checkboxId="quote-privacy-consent"
        disabled={isFormDisabled}
        error={getFieldError("privacyConsent")}
        errorId="quote-privacy-consent-error"
        helpId="quote-privacy-consent-help"
        onChange={() => clearFieldError("privacyConsent")}
      />
      <PublicFormPrivacyNotice dataUseText="Usaremos este briefing para valorar alcance, referencias y siguiente paso. Solo lo comparte el estudio para responderte con una propuesta o aclaración útil." />
      <PublicFormStatusPanel
        actions={successActions}
        message={statusMessage}
        inlineAction={
          isSubmissionLocked
            ? {
                label: "Enviar otro briefing",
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
        successTitle={successTitle}
      />
      <SubmitQuoteButton
        isBusy={isSubmitting}
        isLocked={isSubmissionLocked}
        label={submitLabel}
      />
    </form>
  );
}
