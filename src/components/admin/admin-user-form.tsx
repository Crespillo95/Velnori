"use client";

import { UserRole } from "@prisma/client";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  adminUserActionState,
  adminUserSchema,
  type AdminUserActionState
} from "@/lib/admin/user-management";

function SubmitButton({ editing }: { editing: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit">
      {pending ? "Guardando..." : editing ? "Guardar cambios" : "Crear usuario"}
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

type AdminUserFormValues = {
  userId?: string;
  name: string;
  email: string;
  username: string;
  role: UserRole;
  companyName: string;
  phone: string;
  taxId: string;
};

export function AdminUserForm({
  action,
  defaultValues,
  editing
}: {
  action: (
    state: AdminUserActionState,
    formData: FormData
  ) => Promise<AdminUserActionState>;
  defaultValues: AdminUserFormValues;
  editing: boolean;
}) {
  const [state, formAction] = useActionState(action, adminUserActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});

  const values = {
    userId: state.values?.userId ?? defaultValues.userId ?? "",
    name: state.values?.name ?? defaultValues.name,
    email: state.values?.email ?? defaultValues.email,
    username: state.values?.username ?? defaultValues.username,
    role: (state.values?.role as UserRole | undefined) ?? defaultValues.role,
    companyName: state.values?.companyName ?? defaultValues.companyName,
    phone: state.values?.phone ?? defaultValues.phone,
    taxId: state.values?.taxId ?? defaultValues.taxId
  };

  return (
    <form
      action={formAction}
      className="space-y-6"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = adminUserSchema.safeParse({
          userId: formData.get("userId") || undefined,
          name: formData.get("name"),
          email: formData.get("email"),
          username: formData.get("username"),
          role: formData.get("role"),
          companyName: formData.get("companyName"),
          phone: formData.get("phone"),
          taxId: formData.get("taxId"),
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
      <input defaultValue={values.userId} name="userId" type="hidden" />

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Nombre</span>
          <Input defaultValue={values.name} name="name" required />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "name")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Email</span>
          <Input defaultValue={values.email} name="email" required type="email" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "email")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Username</span>
          <Input defaultValue={values.username} name="username" placeholder="opcional" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "username")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Rol</span>
          <select
            className="input-base w-full"
            defaultValue={values.role}
            name="role"
            required
          >
            <option value={UserRole.ADMIN}>ADMIN</option>
            <option value={UserRole.CLIENT}>CLIENT</option>
          </select>
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "role")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Empresa</span>
          <Input defaultValue={values.companyName} name="companyName" placeholder="opcional" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "companyName")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Telefono</span>
          <Input defaultValue={values.phone} name="phone" placeholder="opcional" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "phone")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Tax ID / NIF</span>
          <Input defaultValue={values.taxId} name="taxId" placeholder="opcional" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "taxId")} />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <PasswordField
          autoComplete={editing ? "new-password" : "new-password"}
          error={getFirstError(clientErrors, state.fieldErrors, "password")}
          label={editing ? "Nueva contrasena" : "Contrasena inicial"}
          name="password"
        />
        <PasswordField
          autoComplete="new-password"
          error={getFirstError(clientErrors, state.fieldErrors, "confirmPassword")}
          label={editing ? "Confirmar nueva contrasena" : "Confirmar contrasena"}
          name="confirmPassword"
        />
      </div>

      {editing ? (
        <p className="text-sm leading-6 text-black/52">
          Si dejas la contrasena vacia, se conserva la actual. Nunca se muestra ni se reutiliza el
          hash existente.
        </p>
      ) : (
        <p className="text-sm leading-6 text-black/52">
          La contrasena se guarda de forma segura con hash. El usuario podra iniciar sesion con su
          email o username segun la configuracion actual.
        </p>
      )}

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton editing={editing} />
    </form>
  );
}
