"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FormMessage } from "@/components/auth/form-message";
import { useLocale } from "@/components/i18n/locale-provider";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { type AuthActionState, idleAuthActionState } from "@/lib/auth/auth-errors";
import { getPasswordResetConfirmSchema } from "@/lib/auth/schemas";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";

function SubmitButton({ idleLabel, pendingLabel }: { idleLabel: string; pendingLabel: string }) {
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

export function PasswordResetForm({
  action,
  token
}: {
  action: (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;
  token: string;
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
        const parsed = getPasswordResetConfirmSchema(locale).safeParse({
          token: formData.get("token"),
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
      <input name="token" type="hidden" value={token} />
      <input name="locale" type="hidden" value={locale} />

      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "password")}
        label={copy.resetPassword.passwordLabel}
        name="password"
      />

      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "confirmPassword")}
        label={copy.resetPassword.passwordConfirmLabel}
        name="confirmPassword"
      />

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton
        idleLabel={copy.resetPassword.submitIdle}
        pendingLabel={copy.resetPassword.submitPending}
      />
    </form>
  );
}
