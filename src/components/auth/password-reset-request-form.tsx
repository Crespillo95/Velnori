"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type AuthActionState, idleAuthActionState } from "@/lib/auth/auth-errors";
import { passwordResetRequestSchema } from "@/lib/auth/schemas";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" type="submit">
      {pending ? "Enviando..." : "Enviar enlace"}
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
  const emailError = clientErrors.email?.[0] ?? state.fieldErrors?.email?.[0];

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = passwordResetRequestSchema.safeParse({
          email: formData.get("email")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Email</span>
        <Input
          aria-invalid={Boolean(emailError)}
          autoComplete="email"
          defaultValue={state.values?.email}
          name="email"
          placeholder="tu@email.com"
          required
          type="email"
        />
        <FieldError error={emailError} />
      </label>

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
