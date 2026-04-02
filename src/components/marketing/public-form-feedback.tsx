"use client";

import type { ReactNode } from "react";
import type { RefObject } from "react";

import { LocalizedLink } from "@/components/i18n/localized-link";
import { useLocale } from "@/components/i18n/locale-provider";
import type { ActionState } from "@/lib/actions/shared";

import { Button } from "@/components/ui/button";
import { legalRoutes } from "@/lib/legal/config";
import { getPublicFormUiCopy } from "@/lib/i18n/public-forms";
import { cn } from "@/lib/utils";

type FormActionLink = {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "ghost" | "inverted";
};

type FormInlineAction = {
  label: string;
  onClick: () => void;
};

export function mergeDescribedBy(...ids: Array<string | undefined>) {
  const value = ids.filter(Boolean).join(" ");
  return value.length > 0 ? value : undefined;
}

export function PublicFormFieldHint({
  id,
  children
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <p className="field-help" id={id}>
      {children}
    </p>
  );
}

export function PublicFormFieldError({
  id,
  message
}: {
  id: string;
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p
      aria-live="assertive"
      className="mt-2 text-sm text-[#ff8d8d]"
      id={id}
      role="alert"
    >
      {message}
    </p>
  );
}

export function PublicFormPrivacyNotice({
  className,
  dataUseText
}: {
  className?: string;
  dataUseText?: string;
}) {
  const { locale } = useLocale();
  const copy = getPublicFormUiCopy(locale);
  const resolvedDataUseText = dataUseText ?? copy.defaultPrivacyDataUse;

  return (
    <div
      className={cn(
        "grid gap-2 rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] px-4 py-4 text-sm leading-7 text-white/72",
        className
      )}
    >
      <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
        {copy.fieldsMarked}
      </p>
      <p>
        {resolvedDataUseText}{" "}
        <LocalizedLink
          className="font-medium text-[#9fe4ee] underline underline-offset-4 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/40"
          href={legalRoutes.privacy}
        >
          {copy.privacyPolicy}
        </LocalizedLink>
        .
      </p>
    </div>
  );
}

export function PublicFormConsentField({
  checkboxId,
  disabled,
  error,
  errorId,
  helpId,
  onChange
}: {
  checkboxId: string;
  disabled?: boolean;
  error?: string;
  errorId: string;
  helpId: string;
  onChange?: () => void;
}) {
  const { locale } = useLocale();
  const copy = getPublicFormUiCopy(locale);

  return (
    <div className="grid gap-2 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
      <label className="flex items-start gap-3 text-sm leading-7 text-white/76" htmlFor={checkboxId}>
        <input
          aria-describedby={mergeDescribedBy(helpId, error ? errorId : undefined)}
          aria-invalid={Boolean(error)}
          className="consent-checkbox mt-1"
          disabled={disabled}
          id={checkboxId}
          name="privacyConsent"
          onChange={onChange}
          required
          type="checkbox"
          value="accepted"
        />
        <span>
          {copy.consentLabelPrefix}{" "}
          <LocalizedLink
            className="font-medium text-[#9fe4ee] underline underline-offset-4 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/40"
            href={legalRoutes.privacy}
            rel="noopener noreferrer"
            target="_blank"
          >
            {copy.privacyPolicy}
          </LocalizedLink>
          .
        </span>
      </label>
      <p className="field-help mt-0" id={helpId}>
        {copy.consentHelp}
      </p>
      <PublicFormFieldError id={errorId} message={error} />
    </div>
  );
}

export function PublicFormStatusPanel({
  state,
  message,
  statusRef,
  successTitle,
  actions = [],
  errorActions = [],
  className,
  inlineAction
}: {
  state: ActionState;
  message?: string;
  statusRef: RefObject<HTMLDivElement | null>;
  successTitle: string;
  actions?: FormActionLink[];
  errorActions?: FormActionLink[];
  className?: string;
  inlineAction?: FormInlineAction;
}) {
  const { locale } = useLocale();
  const copy = getPublicFormUiCopy(locale);

  if (!message) {
    return null;
  }

  const isSuccess = state.status === "success";
  const isError = state.status === "error";
  const hasFieldErrors = Boolean(state.fieldErrors && Object.keys(state.fieldErrors).length > 0);
  const visibleActions = isSuccess ? actions : isError && !hasFieldErrors ? errorActions : [];
  const title = isSuccess
    ? successTitle
    : state.status === "error"
      ? copy.statusCouldNotComplete
      : copy.statusReviewFields;

  return (
    <div
      aria-live={isSuccess ? "polite" : "assertive"}
      className={cn(
        "rounded-[20px] px-4 py-4 text-sm",
        isSuccess
          ? "border border-[#6fc8da]/18 bg-[#159db0]/10 text-[#9fe4ee]"
          : "border border-[#ff8d8d]/18 bg-[#7a2c2c]/18 text-[#ffb2b2]",
        className
      )}
      ref={statusRef}
      role={isSuccess ? "status" : "alert"}
      tabIndex={-1}
    >
      <p className="text-[11px] uppercase tracking-[0.24em]">
        {title}
      </p>
      <p className="mt-2 leading-7">{message}</p>
      {visibleActions.length ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {visibleActions.map((action) => (
            <Button href={action.href} key={`${action.href}-${action.label}`} variant={action.variant ?? "secondary"}>
              {action.label}
            </Button>
          ))}
        </div>
      ) : null}
      {isSuccess && inlineAction ? (
        <div className="mt-3">
          <Button onClick={inlineAction.onClick} type="button" variant="ghost">
            {inlineAction.label}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export type { FormActionLink, FormInlineAction };
