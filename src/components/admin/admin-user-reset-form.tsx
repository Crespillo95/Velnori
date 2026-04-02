"use client";

import { useActionState, useRef } from "react";

import { FormMessage } from "@/components/auth/form-message";
import { resetManagedUserAccessAction } from "@/lib/actions/admin";
import {
  adminUserTaskState,
  type AdminUserTaskState
} from "@/lib/admin/user-management";

export function AdminUserResetForm({
  userId,
  label = "Restablecer acceso",
  compact,
  disabled,
  disabledReason
}: {
  userId: string;
  label?: string;
  compact?: boolean;
  disabled?: boolean;
  disabledReason?: string;
}) {
  const [state, formAction] = useActionState<AdminUserTaskState, FormData>(
    resetManagedUserAccessAction,
    adminUserTaskState
  );
  const formRef = useRef<HTMLFormElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  function openDialog() {
    if (disabled) {
      return;
    }

    dialogRef.current?.showModal();
  }

  return (
    <div className="space-y-2">
      <form action={formAction} ref={formRef}>
        <input name="userId" type="hidden" value={userId} />
        <button
          className={
            compact
              ? "w-full rounded-[16px] px-3 py-2 text-left text-sm font-medium text-[#18344d] transition hover:bg-[#eef5fb] hover:text-[#10263b] disabled:cursor-not-allowed disabled:text-[#9aaabb]"
              : "text-sm font-medium text-[#0f5f8e] transition hover:text-[#16a3bf] disabled:cursor-not-allowed disabled:text-[#9aaabb]"
          }
          disabled={disabled}
          onClick={(event) => {
            event.preventDefault();
            openDialog();
          }}
          type="button"
        >
          {label}
        </button>
      </form>

      {disabledReason ? <p className="text-xs text-[#6d8194]">{disabledReason}</p> : null}

      {state.message ? <FormMessage message={state.message} status={state.status} /> : null}
      {state.values?.previewResetUrl ? (
        <a
          className="block text-sm font-medium text-[#0f5f8e] underline decoration-[#9ecae5] underline-offset-4"
          href={state.values.previewResetUrl}
          rel="noreferrer"
          target="_blank"
        >
          Abrir enlace temporal de reseteo
        </a>
      ) : null}

      <dialog
        className="w-[min(92vw,480px)] rounded-[28px] border border-[#d7e4ef] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,248,252,0.96))] p-0 text-[#10263b] shadow-[0_36px_90px_rgba(15,23,42,0.22)] backdrop:bg-[#07111b]/48"
        ref={dialogRef}
      >
        <div className="p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6f8396]">
            Restablecer acceso
          </p>
          <h4 className="mt-3 text-2xl font-semibold text-[#10263b]">
            Confirmar envío de acceso nuevo
          </h4>
          <p className="mt-3 text-sm leading-7 text-[#5b7084]">
            Se enviará un correo de reseteo o una nueva invitación según el estado actual de la
            cuenta.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d7e4ef] bg-white px-5 text-sm font-semibold text-[#17324a] transition hover:border-[#b8d2e5] hover:bg-[#f8fbfd]"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              Cancelar
            </button>
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-5 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(15,95,142,0.24)] transition hover:brightness-[1.05]"
              onClick={() => {
                dialogRef.current?.close();
                formRef.current?.requestSubmit();
              }}
              type="button"
            >
              Confirmar
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
