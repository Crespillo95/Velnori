"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Aprobando..." : "Aprobar entrega"}</Button>;
}

export function PortalPhaseApprovalForm({
  phaseId,
  action
}: {
  phaseId: string;
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);

  return (
    <form action={formAction} className="space-y-4">
      <input name="phaseId" type="hidden" value={phaseId} />
      <p className="portal-copy text-sm leading-7">
        Cuando la entrega cumpla con el alcance validado, puedes aprobar esta fase para dejarla
        cerrada en el historico del proyecto.
      </p>
      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
