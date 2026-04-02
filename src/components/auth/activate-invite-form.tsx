"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { useLocale } from "@/components/i18n/locale-provider";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { getActivatePortalInviteSchema } from "@/lib/portal/schemas";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";

function SubmitButton({ idleLabel, pendingLabel }: { idleLabel: string; pendingLabel: string }) {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? pendingLabel : idleLabel}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function ActivateInviteForm({
  action,
  token,
  email
}: {
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  token: string;
  email: string;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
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
        const parsed = getActivatePortalInviteSchema(locale).safeParse({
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
      <input name="email" type="hidden" value={email} />
      <input name="locale" type="hidden" value={locale} />

      <div className="rounded-[22px] border border-black/8 bg-white/72 px-4 py-4 text-sm text-black/62">
        {copy.activateAccount.formBody} <strong className="text-black">{email}</strong>.
      </div>

      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "password")}
        label={copy.activateAccount.formPasswordLabel}
        name="password"
      />
      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "confirmPassword")}
        label={copy.activateAccount.formPasswordConfirmLabel}
        name="confirmPassword"
      />

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton
        idleLabel={copy.activateAccount.submitIdle}
        pendingLabel={copy.activateAccount.submitPending}
      />
    </form>
  );
}
