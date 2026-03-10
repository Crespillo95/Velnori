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
    <form action={formAction} className="dark-form-panel space-y-5">
      <div className="border-b border-white/10 pb-5">
        <p className="subtle-kicker">Mensaje directo</p>
        <p className="mt-3 max-w-[34rem] text-sm leading-7 text-white/72">
          Cuéntanos qué necesitas, qué tipo de negocio tienes y qué objetivo debería resolver la web.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            Nombre
          </label>
          <Input id="name" name="name" placeholder="Tu nombre" required />
        </div>
        <div>
          <label className="field-label" htmlFor="email">
            Email
          </label>
          <Input id="email" name="email" placeholder="nombre@empresa.com" required type="email" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="phone">
            Telefono
          </label>
          <Input id="phone" name="phone" placeholder="+34 ..." />
        </div>
        <div>
          <label className="field-label" htmlFor="subject">
            Asunto
          </label>
          <Input id="subject" name="subject" placeholder="Necesito una web corporativa" required />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="message">
          Mensaje
        </label>
        <Textarea id="message" name="message" placeholder="Cuéntame contexto, objetivos y timing." required />
      </div>
      <div>
        <label className="field-label" htmlFor="attachments">
          Adjuntos opcionales
        </label>
        <input className="input-base h-auto py-3 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:uppercase file:tracking-[0.2em] file:text-white/72" id="attachments" multiple name="attachments" type="file" />
      </div>
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      {state.message ? (
        <p className={state.status === "success" ? "text-sm text-[#9fe4ee]" : "text-sm text-[#ff8d8d]"}>
          {state.message}
        </p>
      ) : null}
      <SubmitButton />
    </form>
  );
}
