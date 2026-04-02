"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { useLocale } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type AuthActionState, idleAuthActionState } from "@/lib/auth/auth-errors";
import { getPasswordResetRequestSchema } from "@/lib/auth/schemas";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";

function SubmitButton({ idleLabel, pendingLabel }: { idleLabel: string; pendingLabel: string }) {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" type="submit">
      {pending ? pendingLabel : idleLabel}
    </Button>
  );
}

export function PasswordResetRequestForm({
  action
}: {
  action: (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;
}) {
  const [state, formAction] = useActionState(action, idleAuthActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const identifierError = clientErrors.identifier?.[0] ?? state.fieldErrors?.identifier?.[0];
  const previewResetUrl = state.values?.previewResetUrl;
  const { locale } = useLocale();
  const copy = getAuthUiCopy(locale);

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = getPasswordResetRequestSchema(locale).safeParse({
          identifier: formData.get("identifier")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <input name="locale" type="hidden" value={locale} />

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">{copy.forgotPassword.identifierLabel}</span>
        <Input
          aria-invalid={Boolean(identifierError)}
          autoComplete="username"
          defaultValue={state.values?.identifier}
          name="identifier"
          placeholder={copy.forgotPassword.identifierPlaceholder}
          required
          type="text"
        />
        <FieldError error={identifierError} />
      </label>

      <FormMessage message={state.message} status={state.status} />
      {previewResetUrl ? (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 break-all">
          {copy.forgotPassword.previewLabel}{" "}
          <a className="font-medium text-[#0f5f8e] underline underline-offset-2" href={previewResetUrl}>
            {previewResetUrl}
          </a>
        </p>
      ) : null}
      <SubmitButton
        idleLabel={copy.forgotPassword.submitIdle}
        pendingLabel={copy.forgotPassword.submitPending}
      />
    </form>
  );
}
