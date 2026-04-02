"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useLocale } from "@/components/i18n/locale-provider";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type AuthActionState, idleAuthActionState } from "@/lib/auth/auth-errors";
import { getLoginCredentialsSchema } from "@/lib/auth/schemas";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";

function LoginSubmitButton({ idleLabel, pendingLabel }: { idleLabel: string; pendingLabel: string }) {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" type="submit">
      {pending ? pendingLabel : idleLabel}
    </Button>
  );
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function LoginForm({
  action,
  showRegisterLink = false
}: {
  action: (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;
  showRegisterLink?: boolean;
}) {
  const [state, formAction] = useActionState(action, idleAuthActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const { locale } = useLocale();
  const copy = getAuthUiCopy(locale);

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = getLoginCredentialsSchema(locale).safeParse({
          emailOrUsername: formData.get("emailOrUsername"),
          password: formData.get("password")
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
        <span className="mb-2 block text-sm font-medium text-black/70">{copy.login.emailLabel}</span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "emailOrUsername"))}
          autoComplete="username"
          defaultValue={state.values?.emailOrUsername}
          name="emailOrUsername"
          placeholder={copy.login.emailPlaceholder}
          required
        />
        <FieldError
          error={getFirstError(clientErrors, state.fieldErrors, "emailOrUsername")}
        />
      </label>

      <PasswordField
        autoComplete="current-password"
        error={getFirstError(clientErrors, state.fieldErrors, "password")}
        label={copy.login.passwordLabel}
        name="password"
      />

      <p className="text-sm text-black/58">
        <LocalizedLink
          className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]"
          href="/recuperar-contrasena"
        >
          {copy.login.forgotPasswordLabel}
        </LocalizedLink>
      </p>

      <FormMessage message={state.message} status={state.status} />
      <LoginSubmitButton
        idleLabel={copy.login.submitIdle}
        pendingLabel={copy.login.submitPending}
      />

      {showRegisterLink ? (
        <p className="text-sm text-black/58">
          {copy.login.noAccountLabel}{" "}
          <LocalizedLink
            className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]"
            href="/register"
          >
            {copy.login.createAccountLabel}
          </LocalizedLink>
        </p>
      ) : null}
    </form>
  );
}
