"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { clientPhaseAcceptanceSchema } from "@/lib/portal/schemas";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Validando..." : "Aceptar propuesta"}</Button>;
}

export function PortalPhaseAcceptanceForm({
  phaseId,
  action
}: {
  phaseId: string;
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientError, setClientError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (state.status === "success") {
      router.refresh();
    }
  }, [router, state.status]);

  return (
    <form
      action={formAction}
      className="space-y-4"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = clientPhaseAcceptanceSchema.safeParse({
          phaseId: formData.get("phaseId"),
          scopeAccepted: formData.get("scopeAccepted") === "on"
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientError(parsed.error.flatten().fieldErrors.scopeAccepted?.[0]);
          return;
        }

        setClientError(undefined);
      }}
    >
      <input name="phaseId" type="hidden" value={phaseId} />
      <label className="portal-card portal-heading flex gap-3 rounded-[22px] px-4 py-4 text-sm shadow-[0_12px_30px_rgba(10,10,10,0.03)]">
        <input className="mt-1 h-4 w-4" name="scopeAccepted" type="checkbox" />
        <span>
          He revisado la propuesta y estoy de acuerdo.
        </span>
      </label>
      <FieldError error={clientError ?? state.fieldErrors?.scopeAccepted?.[0]} />
      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
