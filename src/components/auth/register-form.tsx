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
import { registerSchema } from "@/lib/auth/schemas";

function RegisterSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" type="submit">
      {pending ? "Creando cuenta..." : "Crear cuenta"}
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

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = registerSchema.safeParse({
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
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Nombre</span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "name"))}
          autoComplete="name"
          defaultValue={state.values?.name}
          name="name"
          placeholder="Nombre y apellidos"
          required
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "name")} />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">
          Usuario opcional
        </span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "username"))}
          autoComplete="username"
          defaultValue={state.values?.username}
          maxLength={30}
          minLength={3}
          name="username"
          pattern="[A-Za-z0-9._-]{3,30}"
          placeholder="usuario"
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "username")} />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-black/70">Email</span>
        <Input
          aria-invalid={Boolean(getFirstError(clientErrors, state.fieldErrors, "email"))}
          autoComplete="email"
          defaultValue={state.values?.email}
          name="email"
          placeholder="tu@email.com"
          required
          type="email"
        />
        <FieldError error={getFirstError(clientErrors, state.fieldErrors, "email")} />
      </label>

      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "password")}
        label="Contrasena"
        name="password"
      />

      <PasswordField
        autoComplete="new-password"
        error={getFirstError(clientErrors, state.fieldErrors, "confirmPassword")}
        label="Confirmar contrasena"
        name="confirmPassword"
      />

      <p className="text-xs leading-6 text-black/55">
        Minimo 8 caracteres, con mayuscula, minuscula y numero.
      </p>

      <FormMessage message={state.message} status={state.status} />
      <RegisterSubmitButton />

      <p className="text-sm text-black/58">
        ¿Ya tienes cuenta?{" "}
        <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/login">
          Iniciar sesion
        </Link>
      </p>
    </form>
  );
}
