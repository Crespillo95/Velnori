"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type AuthActionState, idleAuthActionState } from "@/lib/auth/auth-errors";
import { loginCredentialsSchema } from "@/lib/auth/schemas";

function LoginSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" type="submit">
      {pending ? "Accediendo..." : "Entrar"}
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

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = loginCredentialsSchema.safeParse({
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
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Email o usuario</span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "emailOrUsername"))}
          autoComplete="username"
          defaultValue={state.values?.emailOrUsername}
          name="emailOrUsername"
          placeholder="tu@email.com o usuario"
          required
        />
        <FieldError
          error={getFirstError(clientErrors, state.fieldErrors, "emailOrUsername")}
        />
      </label>

      <PasswordField
        autoComplete="current-password"
        error={getFirstError(clientErrors, state.fieldErrors, "password")}
        label="Contrasena"
        name="password"
      />

      <p className="text-sm text-black/58">
        <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/recuperar-contrasena">
          He olvidado mi contrasena
        </Link>
      </p>

      <FormMessage message={state.message} status={state.status} />
      <LoginSubmitButton />

      {showRegisterLink ? (
        <p className="text-sm text-black/58">
          ¿No tienes cuenta?{" "}
          <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/register">
            Crear cuenta
          </Link>
        </p>
      ) : null}
    </form>
  );
}
