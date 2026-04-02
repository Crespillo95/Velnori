"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import { z } from "zod";

import { LocalizedLink } from "@/components/i18n/localized-link";
import { FormRuntimeMetadataFields } from "@/components/marketing/form-runtime-metadata-fields";
import { useLocale } from "@/components/i18n/locale-provider";
import { usePublicForm } from "@/hooks/use-public-form";
import { sendContactAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { legalRoutes } from "@/lib/legal/config";
import type { PremiumRestaurantDemoDefinition } from "@/lib/demo/premium-restaurant-demo";
import { sanitizeInput } from "@/lib/validation/forms";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ReservationFieldName =
  | "name"
  | "email"
  | "phone"
  | "reservationDate"
  | "reservationWindow"
  | "partySize"
  | "occasion"
  | "notes"
  | "privacyConsent";

function preprocessRequiredText(error: string, max = 200) {
  return z.preprocess(
    (value) => (typeof value === "string" ? sanitizeInput(value) : ""),
    z.string().min(1, error).max(max)
  );
}

function preprocessOptionalText(max = 5000) {
  return z.preprocess((value) => {
    if (typeof value !== "string") {
      return undefined;
    }

    const sanitized = sanitizeInput(value);
    return sanitized.length > 0 ? sanitized : undefined;
  }, z.string().max(max).optional());
}

function preprocessEmail(error: string) {
  return z.preprocess(
    (value) => (typeof value === "string" ? sanitizeInput(value).toLowerCase() : ""),
    z.string().email(error)
  );
}

function preprocessPrivacy(error: string) {
  return z.preprocess(
    (value) => {
      if (typeof value !== "string") {
        return false;
      }

      return ["accepted", "on", "true", "1", "yes"].includes(
        sanitizeInput(value).toLowerCase()
      );
    },
    z.literal(true, {
      errorMap: () => ({ message: error })
    })
  );
}

function ReservationSubmitButton({
  busyLabel,
  disabled,
  label,
  lockedLabel
}: {
  busyLabel: string;
  disabled: boolean;
  label: string;
  lockedLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button
      aria-disabled={pending || disabled}
      className="w-full min-h-14 text-base"
      data-analytics-event="restaurant_reservation_requested"
      data-cta="restaurant-reservation-submit"
      disabled={pending || disabled}
      type="submit"
    >
      {pending ? busyLabel : disabled ? lockedLabel : label}
    </Button>
  );
}

function FieldError({
  message
}: {
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-[#f2a39a]">{message}</p>;
}

export function RestaurantReservationForm({
  businessName,
  copy,
  className
}: {
  businessName: string;
  copy: PremiumRestaurantDemoDefinition["reservationForm"];
  className?: string;
}) {
  const { locale } = useLocale();
  const [reservationDate, setReservationDate] = useState("");
  const [reservationWindow, setReservationWindow] = useState("");
  const [partySize, setPartySize] = useState("");
  const [occasion, setOccasion] = useState("");
  const [notes, setNotes] = useState("");
  const [state, formAction] = useActionState(sendContactAction, idleActionState);
  const schema = useMemo(
    () =>
      z.object({
        name: preprocessRequiredText(copy.validation.name, 120),
        email: preprocessEmail(copy.validation.email),
        phone: preprocessOptionalText(40),
        reservationDate: preprocessRequiredText(copy.fields.reservationDate.error, 40),
        reservationWindow: preprocessRequiredText(copy.fields.reservationWindow.error, 80),
        partySize: preprocessRequiredText(copy.fields.partySize.error, 40),
        occasion: preprocessOptionalText(160),
        notes: preprocessOptionalText(1200),
        privacyConsent: preprocessPrivacy(copy.validation.privacyConsent)
      }),
    [copy]
  );
  const {
    clearFieldError,
    displayMessage,
    displayState,
    formRef,
    getFieldError,
    handleSubmit,
    isSubmissionLocked,
    isSubmitting,
    statusRef
  } = usePublicForm<ReservationFieldName>({
    state,
    schema,
    fieldOrder: [
      "name",
      "email",
      "phone",
      "reservationDate",
      "reservationWindow",
      "partySize",
      "occasion",
      "notes",
      "privacyConsent"
    ],
    invalidFormMessage: copy.invalidFormMessage
  });

  useEffect(() => {
    if (displayState.status !== "success") {
      return;
    }

    setReservationDate("");
    setReservationWindow("");
    setPartySize("");
    setOccasion("");
    setNotes("");
  }, [displayState.status]);

  const minReservationDate = useMemo(() => {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 1);
    return nextDate.toISOString().slice(0, 10);
  }, []);

  const composedMessage = useMemo(() => {
    const lines = [
      copy.messageLead,
      "",
      locale === "en" ? `Restaurant: ${businessName}` : `Restaurante: ${businessName}`,
      locale === "en"
        ? `Preferred date: ${reservationDate || "-"}`
        : `Fecha deseada: ${reservationDate || "-"}`,
      locale === "en"
        ? `Service window: ${reservationWindow || "-"}`
        : `Franja o experiencia: ${reservationWindow || "-"}`,
      locale === "en"
        ? `Party size: ${partySize || "-"}`
        : `Número de personas: ${partySize || "-"}`,
      locale === "en" ? `Occasion: ${occasion || "-"}` : `Ocasión: ${occasion || "-"}`,
      locale === "en" ? "Notes:" : "Notas:",
      notes || "-"
    ];

    return lines.join("\n");
  }, [businessName, copy.messageLead, locale, notes, occasion, partySize, reservationDate, reservationWindow]);

  const statusMessage =
    displayState.status === "success" ? copy.successMessage : displayMessage;
  const labelClassName =
    "mb-2 block text-sm font-medium text-[color:var(--restaurant-ink)]";
  const hintClassName = "mt-2 text-xs leading-6 text-[color:var(--restaurant-muted)]";
  const inputClassName =
    "rounded-[18px] border-[color:var(--restaurant-line)] bg-white/6 text-[color:var(--restaurant-ink)] placeholder:text-[color:var(--restaurant-muted)]";

  return (
    <form
      action={formAction}
      aria-busy={isSubmitting}
      className={cn("grid gap-5", className)}
      noValidate
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <FormRuntimeMetadataFields source="restaurant-demo-reservation" />
      <input name="subject" type="hidden" value={copy.hiddenSubject} />
      <input name="message" type="hidden" value={composedMessage} />

      <div className="grid gap-2">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--restaurant-accent-strong)]">
          {copy.eyebrow}
        </p>
        <h3 className="font-display text-[clamp(2rem,4vw,2.8rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--restaurant-ink)]">
          {copy.title}
        </h3>
        <p className="max-w-[42rem] text-sm leading-7 text-[color:var(--restaurant-muted)]">
          {copy.body}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClassName} htmlFor="restaurant-booking-name">
            {copy.fields.name.label} *
          </label>
          <Input
            aria-invalid={Boolean(getFieldError("name"))}
            autoComplete="name"
            className={inputClassName}
            disabled={isSubmitting}
            id="restaurant-booking-name"
            name="name"
            onChange={() => clearFieldError("name")}
            placeholder={copy.fields.name.placeholder}
            required
          />
          <p className={hintClassName}>{copy.fields.name.hint}</p>
          <FieldError message={getFieldError("name")} />
        </div>
        <div>
          <label className={labelClassName} htmlFor="restaurant-booking-email">
            {copy.fields.email.label} *
          </label>
          <Input
            aria-invalid={Boolean(getFieldError("email"))}
            autoComplete="email"
            className={inputClassName}
            disabled={isSubmitting}
            id="restaurant-booking-email"
            name="email"
            onChange={() => clearFieldError("email")}
            placeholder={copy.fields.email.placeholder}
            required
            spellCheck={false}
            type="email"
          />
          <p className={hintClassName}>{copy.fields.email.hint}</p>
          <FieldError message={getFieldError("email")} />
        </div>
        <div>
          <label className={labelClassName} htmlFor="restaurant-booking-phone">
            {copy.fields.phone.label}
          </label>
          <Input
            autoComplete="tel"
            className={inputClassName}
            disabled={isSubmitting}
            id="restaurant-booking-phone"
            name="phone"
            onChange={() => clearFieldError("phone")}
            placeholder={copy.fields.phone.placeholder}
            type="tel"
          />
          <p className={hintClassName}>{copy.fields.phone.hint}</p>
          <FieldError message={getFieldError("phone")} />
        </div>
        <div>
          <label className={labelClassName} htmlFor="restaurant-booking-date">
            {copy.fields.reservationDate.label} *
          </label>
          <Input
            aria-invalid={Boolean(getFieldError("reservationDate"))}
            className={inputClassName}
            disabled={isSubmitting}
            id="restaurant-booking-date"
            min={minReservationDate}
            name="reservationDate"
            onChange={(event) => {
              setReservationDate(event.target.value);
              clearFieldError("reservationDate");
            }}
            required
            type="date"
            value={reservationDate}
          />
          <p className={hintClassName}>{copy.fields.reservationDate.hint}</p>
          <FieldError message={getFieldError("reservationDate")} />
        </div>
        <div>
          <label className={labelClassName} htmlFor="restaurant-booking-window">
            {copy.fields.reservationWindow.label} *
          </label>
          <select
            aria-invalid={Boolean(getFieldError("reservationWindow"))}
            className={cn("input-base", inputClassName)}
            disabled={isSubmitting}
            id="restaurant-booking-window"
            name="reservationWindow"
            onChange={(event) => {
              setReservationWindow(event.target.value);
              clearFieldError("reservationWindow");
            }}
            required
            value={reservationWindow}
          >
            <option value="">{copy.fields.reservationWindow.placeholder}</option>
            {copy.fields.reservationWindow.options.map((option) => (
              <option key={option.value} value={option.label}>
                {option.label}
              </option>
            ))}
          </select>
          <p className={hintClassName}>{copy.fields.reservationWindow.hint}</p>
          <FieldError message={getFieldError("reservationWindow")} />
        </div>
        <div>
          <label className={labelClassName} htmlFor="restaurant-booking-party-size">
            {copy.fields.partySize.label} *
          </label>
          <select
            aria-invalid={Boolean(getFieldError("partySize"))}
            className={cn("input-base", inputClassName)}
            disabled={isSubmitting}
            id="restaurant-booking-party-size"
            name="partySize"
            onChange={(event) => {
              setPartySize(event.target.value);
              clearFieldError("partySize");
            }}
            required
            value={partySize}
          >
            <option value="">{copy.fields.partySize.placeholder}</option>
            {copy.fields.partySize.options.map((option) => (
              <option key={option.value} value={option.label}>
                {option.label}
              </option>
            ))}
          </select>
          <p className={hintClassName}>{copy.fields.partySize.hint}</p>
          <FieldError message={getFieldError("partySize")} />
        </div>
      </div>

      <div>
        <label className={labelClassName} htmlFor="restaurant-booking-occasion">
          {copy.fields.occasion.label}
        </label>
        <Input
          className={inputClassName}
          disabled={isSubmitting}
          id="restaurant-booking-occasion"
          name="occasion"
          onChange={(event) => {
            setOccasion(event.target.value);
            clearFieldError("occasion");
          }}
          placeholder={copy.fields.occasion.placeholder}
          value={occasion}
        />
        <p className={hintClassName}>{copy.fields.occasion.hint}</p>
        <FieldError message={getFieldError("occasion")} />
      </div>

      <div>
        <label className={labelClassName} htmlFor="restaurant-booking-notes">
          {copy.fields.notes.label}
        </label>
        <Textarea
          className={cn("min-h-32", inputClassName)}
          disabled={isSubmitting}
          id="restaurant-booking-notes"
          name="notes"
          onChange={(event) => {
            setNotes(event.target.value);
            clearFieldError("notes");
          }}
          placeholder={copy.fields.notes.placeholder}
          value={notes}
        />
        <p className={hintClassName}>{copy.fields.notes.hint}</p>
        <FieldError message={getFieldError("notes")} />
      </div>

      <div className="rounded-[24px] border border-[color:var(--restaurant-line)] bg-white/5 p-4">
        <label
          className="flex items-start gap-3 text-sm leading-7 text-[color:var(--restaurant-muted)]"
          htmlFor="restaurant-booking-consent"
        >
          <input
            aria-invalid={Boolean(getFieldError("privacyConsent"))}
            className="consent-checkbox mt-1"
            disabled={isSubmitting}
            id="restaurant-booking-consent"
            name="privacyConsent"
            onChange={() => clearFieldError("privacyConsent")}
            required
            type="checkbox"
            value="accepted"
          />
          <span>
            {copy.consent.labelPrefix}{" "}
            <LocalizedLink
              className="font-medium text-[color:var(--restaurant-accent-strong)] underline underline-offset-4"
              href={legalRoutes.privacy}
              target="_blank"
            >
              {copy.consent.linkLabel}
            </LocalizedLink>
            .
          </span>
        </label>
        <p className={hintClassName}>{copy.consent.help}</p>
        <FieldError message={getFieldError("privacyConsent")} />
      </div>

      {statusMessage ? (
        <div
          aria-live={displayState.status === "success" ? "polite" : "assertive"}
          className={cn(
            "rounded-[24px] border p-4 text-sm leading-7",
            displayState.status === "success"
              ? "border-[rgba(108,180,129,0.34)] bg-[rgba(62,101,68,0.24)] text-[color:var(--restaurant-ink)]"
              : "border-[rgba(214,123,103,0.36)] bg-[rgba(89,40,32,0.38)] text-[color:var(--restaurant-ink)]"
          )}
          ref={statusRef}
          role={displayState.status === "success" ? "status" : "alert"}
          tabIndex={-1}
        >
          <p className="text-[11px] uppercase tracking-[0.26em]">
            {displayState.status === "success" ? copy.successTitle : copy.invalidFormMessage}
          </p>
          <p className="mt-2">{statusMessage}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-4">
        <ReservationSubmitButton
          busyLabel={copy.busyLabel}
          disabled={isSubmissionLocked}
          label={copy.submitLabel}
          lockedLabel={copy.lockedLabel}
        />
        <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">
          {copy.expectation}
        </p>
        <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--restaurant-accent-strong)]">
          {copy.note}
        </p>
      </div>
    </form>
  );
}
