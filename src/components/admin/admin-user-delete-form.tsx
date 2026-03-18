"use client";

import { useFormStatus } from "react-dom";

import { deleteManagedUserAction } from "@/lib/actions/admin";

function DeleteButton({
  disabled,
  label
}: {
  disabled?: boolean;
  label?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      className="text-sm font-medium text-red-600 transition hover:text-red-700 disabled:cursor-not-allowed disabled:text-red-300"
      disabled={disabled || pending}
      type="submit"
    >
      {pending ? "Eliminando..." : label ?? "Eliminar"}
    </button>
  );
}

export function AdminUserDeleteForm({
  userId,
  redirectTo,
  searchQuery,
  confirmMessage,
  disabled,
  disabledReason,
  label
}: {
  userId: string;
  redirectTo: string;
  searchQuery?: string;
  confirmMessage: string;
  disabled?: boolean;
  disabledReason?: string;
  label?: string;
}) {
  return (
    <form
      action={deleteManagedUserAction}
      onSubmit={(event) => {
        if (disabled) {
          event.preventDefault();
          return;
        }

        if (!window.confirm(confirmMessage)) {
          event.preventDefault();
        }
      }}
    >
      <input defaultValue={userId} name="userId" type="hidden" />
      <input defaultValue={redirectTo} name="redirectTo" type="hidden" />
      <input defaultValue={searchQuery ?? ""} name="q" type="hidden" />
      <DeleteButton disabled={disabled} label={label} />
      {disabledReason ? <p className="mt-2 text-xs text-black/45">{disabledReason}</p> : null}
    </form>
  );
}
