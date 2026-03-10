"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { bookMeetingAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function SubmitBookingButton() {
  const { pending } = useFormStatus();
  return <Button type="submit">{pending ? "Reservando..." : "Confirmar reunión"}</Button>;
}

export function BookingForm({
  slots
}: {
  slots: Array<{ startsAt: Date; endsAt: Date; label: string }>;
}) {
  const [state, formAction] = useActionState(bookMeetingAction, idleActionState);
  const hasSlots = slots.length > 0;

  return (
    <form action={formAction} className="dark-form-panel space-y-5">
      <div className="border-b border-white/10 pb-5">
        <p className="subtle-kicker">Agenda del estudio</p>
        <p className="mt-3 max-w-[34rem] text-sm leading-7 text-white/72">
          Selecciona un slot real y añade contexto para preparar mejor la reunión desde el principio.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input name="name" placeholder="Nombre" required />
        <Input name="email" placeholder="Email" required type="email" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input name="company" placeholder="Empresa / estudio" />
        <Input defaultValue="Europe/Madrid" name="timezone" placeholder="Europe/Madrid" required />
      </div>
      <div>
        <label className="field-label" htmlFor="startsAt">
          Slot disponible
        </label>
        <select className="input-base" disabled={!hasSlots} id="startsAt" name="startsAt" required>
          {hasSlots ? (
            slots.map((slot) => (
              <option key={slot.startsAt.toISOString()} value={slot.startsAt.toISOString()}>
                {slot.startsAt.toLocaleString("es-ES", {
                  dateStyle: "medium",
                  timeStyle: "short"
                })}{" "}
                · {slot.label}
              </option>
            ))
          ) : (
            <option value="">No hay slots configurados</option>
          )}
        </select>
      </div>
      <Textarea name="notes" placeholder="Cuéntame el contexto para preparar la reunión." />
      <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
      {!hasSlots ? <p className="text-sm text-white/52">Configura disponibilidad desde el panel admin para habilitar reservas.</p> : null}
      {state.message ? (
        <p className={state.status === "success" ? "text-sm text-[#9fe4ee]" : "text-sm text-[#ff8d8d]"}>
          {state.message}
        </p>
      ) : null}
      {hasSlots ? <SubmitBookingButton /> : null}
    </form>
  );
}
