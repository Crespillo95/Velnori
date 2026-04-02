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
import { getRegisterSchema } from "@/lib/auth/schemas";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";

function RegisterSubmitButton({ idleLabel, pendingLabel }: { idleLabel: string; pendingLabel: string }) {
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

export function RegisterForm({
  action
}: {
  action: (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;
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
        const parsed = getRegisterSchema(locale).safeParse({
          name: formData.get("name"),
          username: formData.get("username"),
          email: formData.get("email"),
          password: formData.get("password"),
          confirmPassword: formData.get("confirmPassword")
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
        <span className="mb-2 block text-sm font-medium text-black/70">{copy.register.nameLabel}</span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "name"))}
          autoComplete="name"
          defaultValue={state.values?.name}
          name="name"
          placeholder={copy.register.namePlaceholder}
          required
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "name")} />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">{copy.register.usernameLabel}</span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "username"))}
          autoComplete="username"
          defaultValue={state.values?.username}
          maxLength={30}
          minLength={3}
          name="username"
          pattern="[A-Za-z0-9._-]{3,30}"
          placeholder={copy.register.usernamePlaceholder}
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "username")} />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">{copy.register.emailLabel}</span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "email"))}
          autoComplete="email"
          defaultValue={state.values?.email}
          name="email"
          placeholder={copy.register.emailPlaceholder}
          required
          type="email"
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "email")} />
      </label>

      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "password")}
        label={copy.register.passwordLabel}
        name="password"
      />

      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "confirmPassword")}
        label={copy.register.confirmPasswordLabel}
        name="confirmPassword"
      />

      <p className="text-xs leading-6 text-black/55">{copy.register.passwordHint}</p>

      <FormMessage message={state.message} status={state.status} />
      <RegisterSubmitButton
        idleLabel={copy.register.submitIdle}
        pendingLabel={copy.register.submitPending}
      />

      <p className="text-sm text-black/58">
        {copy.register.alreadyHaveAccountLabel}{" "}
        <LocalizedLink
          className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]"
          href="/login"
        >
          {copy.register.signInLabel}
        </LocalizedLink>
      </p>
    </form>
  );
}
