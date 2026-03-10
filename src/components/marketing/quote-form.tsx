"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { submitQuoteAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function SubmitQuoteButton() {
  const { pending } = useFormStatus();
  return <Button type="submit">{pending ? "Enviando..." : "Solicitar propuesta"}</Button>;
}

export function QuoteForm({ defaultServiceId }: { defaultServiceId?: string }) {
  const [state, formAction] = useActionState(submitQuoteAction, idleActionState);

  return (
    <form action={formAction} className="glass-panel space-y-5 p-6 sm:p-8">
      {defaultServiceId ? <input name="serviceId" type="hidden" value={defaultServiceId} /> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Input name="name" placeholder="Nombre" required />
        <Input name="email" placeholder="Email profesional" required type="email" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input name="phone" placeholder="Teléfono" />
        <Input name="company" placeholder="Empresa / estudio" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input name="projectType" placeholder="Tipo de proyecto" required />
        <Input name="budgetRange" placeholder="Rango de presupuesto" required />
      </div>
      <Input name="timeline" placeholder="Timing estimado" />
      <Textarea name="objectives" placeholder="Objetivos, contexto, diferenciales y referencias." required />
      <Textarea name="references" placeholder="Referencias visuales, links o notas adicionales." />
      <div>
        <label className="mb-2 block text-sm text-black/65" htmlFor="attachments">
          Adjunta briefing, logos o referencias
        </label>
        <input className="input-base h-auto py-3" id="attachments" multiple name="attachments" type="file" />
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      {state.message ? (
        <p className={state.status === "success" ? "text-sm text-pine" : "text-sm text-red-600"}>
          {state.message}
        </p>
      ) : null}
      <SubmitQuoteButton />
    </form>
  );
}
