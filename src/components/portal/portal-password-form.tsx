"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { passwordChangeSchema } from "@/lib/portal/schemas";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Actualizando..." : "Cambiar contrasena"}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function PortalPasswordForm({
  action
}: {
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = passwordChangeSchema.safeParse({
          currentPassword: formData.get("currentPassword"),
          newPassword: formData.get("newPassword"),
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
      <PasswordField
        autoComplete="current-password"
        error={getFirstError(clientErrors, state.fieldErrors, "currentPassword")}
        label="Contrasena actual"
        name="currentPassword"
      />
      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "newPassword")}
        label="Nueva contrasena"
        name="newPassword"
      />
      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "confirmPassword")}
        label="Confirmar nueva contrasena"
        name="confirmPassword"
      />

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
