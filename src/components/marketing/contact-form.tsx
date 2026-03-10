"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { sendContactAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit">{pending ? "Enviando..." : "Enviar mensaje"}</Button>;
}

export function ContactForm() {
  const [state, formAction] = useActionState(sendContactAction, idleActionState);

  return (
    <form action={formAction} className="glass-panel space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-black/65" htmlFor="name">
            Nombre
          </label>
          <Input id="name" name="name" placeholder="Tu nombre" required />
        </div>
        <div>
          <label className="mb-2 block text-sm text-black/65" htmlFor="email">
            Email
          </label>
          <Input id="email" name="email" placeholder="nombre@empresa.com" required type="email" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-black/65" htmlFor="phone">
            Telefono
          </label>
          <Input id="phone" name="phone" placeholder="+34 ..." />
        </div>
        <div>
          <label className="mb-2 block text-sm text-black/65" htmlFor="subject">
            Asunto
          </label>
          <Input id="subject" name="subject" placeholder="Necesito una web corporativa" required />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm text-black/65" htmlFor="message">
          Mensaje
        </label>
        <Textarea id="message" name="message" placeholder="Cuéntame contexto, objetivos y timing." required />
      </div>
      <div>
        <label className="mb-2 block text-sm text-black/65" htmlFor="attachments">
          Adjuntos opcionales
        </label>
        <input className="input-base h-auto py-3" id="attachments" multiple name="attachments" type="file" />
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      {state.message ? (
        <p className={state.status === "success" ? "text-sm text-pine" : "text-sm text-red-600"}>
          {state.message}
        </p>
      ) : null}
      <SubmitButton />
    </form>
  );
}
