"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { clientPhaseRejectionSchema } from "@/lib/portal/schemas";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit" variant="light">{pending ? "Enviando..." : "Solicitar cambios"}</Button>;
}

export function PortalPhaseRejectionForm({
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
        const parsed = clientPhaseRejectionSchema.safeParse({
          phaseId: formData.get("phaseId"),
          feedback: formData.get("feedback")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientError(parsed.error.flatten().fieldErrors.feedback?.[0]);
          return;
        }

        setClientError(undefined);
      }}
    >
      <input name="phaseId" type="hidden" value={phaseId} />
      <label className="grid gap-2">
        <span className="text-sm font-medium text-[--app-ink]">Cambios que quieres</span>
        <Textarea
          name="feedback"
          placeholder="Indica con claridad que quieres cambiar o ajustar antes de aceptar la propuesta."
          rows={4}
        />
      </label>
      <FieldError error={clientError ?? state.fieldErrors?.feedback?.[0]} />
      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
