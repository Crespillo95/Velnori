"use client";

import { useRef } from "react";

import { deleteManagedUserAction } from "@/lib/actions/admin";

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
  const formRef = useRef<HTMLFormElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  return (
    <div className="space-y-2">
      <form action={deleteManagedUserAction} ref={formRef}>
        <input defaultValue={userId} name="userId" type="hidden" />
        <input defaultValue={redirectTo} name="redirectTo" type="hidden" />
        <input defaultValue={searchQuery ?? ""} name="q" type="hidden" />
        <button
          className="text-sm font-medium text-red-600 transition hover:text-red-700 disabled:cursor-not-allowed disabled:text-red-300"
          disabled={disabled}
          onClick={(event) => {
            event.preventDefault();

            if (disabled) {
              return;
            }

            dialogRef.current?.showModal();
          }}
          type="button"
        >
          {label ?? "Eliminar"}
        </button>
      </form>
      {disabledReason ? <p className="text-xs text-black/45">{disabledReason}</p> : null}

      <dialog
        className="w-[min(92vw,480px)] rounded-[28px] border border-[#f0d1d1] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(252,246,246,0.98))] p-0 text-[#10263b] shadow-[0_36px_90px_rgba(15,23,42,0.22)] backdrop:bg-[#07111b]/48"
        ref={dialogRef}
      >
        <div className="p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a25e5e]">
            Acción sensible
          </p>
          <h4 className="mt-3 text-2xl font-semibold text-[#10263b]">Confirmar eliminación</h4>
          <p className="mt-3 text-sm leading-7 text-[#5b7084]">{confirmMessage}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#e3d6d6] bg-white px-5 text-sm font-semibold text-[#17324a] transition hover:bg-[#fbf8f8]"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              Cancelar
            </button>
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b42318] px-5 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(180,35,24,0.2)] transition hover:bg-[#9d1d14]"
              onClick={() => {
                dialogRef.current?.close();
                formRef.current?.requestSubmit();
              }}
              type="button"
            >
              Eliminar usuario
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
