import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveAvailabilityRuleAction, updateMeetingStatusAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminMeetingsPage() {
  const { meetings, availabilityRules } = await getAdminCollections();

  return (
    <AdminShell title="Reuniones" description="Gestiona disponibilidad, confirmaciones, cancelaciones y reprogramaciones.">
      <div className="grid gap-6 xl:grid-cols-2">
        <FormCard title="Nueva regla de disponibilidad" description="Define franjas públicas para calcular slots reservables.">
          <form action={saveAvailabilityRuleAction} className="grid gap-4 md:grid-cols-2">
            <input className="input-base" name="label" placeholder="Etiqueta" required />
            <input className="input-base" max={6} min={0} name="weekday" placeholder="Día (0-6)" required type="number" />
            <input className="input-base" name="startTime" placeholder="09:00" required />
            <input className="input-base" name="endTime" placeholder="13:00" required />
            <input className="input-base" name="durationMin" placeholder="45" required type="number" />
            <input className="input-base" name="timezone" placeholder="Europe/Madrid" required />
            <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
              Guardar regla
            </button>
          </form>
        </FormCard>
        <FormCard title="Actualizar estado" description="Confirma, cancela o marca una reunión para reprogramación.">
          <form action={updateMeetingStatusAction} className="grid gap-4">
            <select className="input-base" name="meetingId" required>
              {meetings.map((meeting) => (
                <option key={meeting.id} value={meeting.id}>
                  {meeting.name} · {new Date(meeting.startsAt).toLocaleString("es-ES")}
                </option>
              ))}
            </select>
            <select className="input-base" name="status" required>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="PENDING">PENDING</option>
              <option value="RESCHEDULED">RESCHEDULED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
            <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
              Actualizar reunión
            </button>
          </form>
        </FormCard>
      </div>
      <DataTable
        columns={["Etiqueta", "Día", "Franja", "Duración"]}
        rows={availabilityRules.map((rule) => [
          rule.label,
          String(rule.weekday),
          `${rule.startTime} - ${rule.endTime}`,
          `${rule.durationMin} min`
        ])}
        title="Disponibilidad"
      />
      <DataTable
        columns={["Cliente", "Email", "Inicio", "Estado", "Timezone"]}
        rows={meetings.map((meeting) => [
          meeting.name,
          meeting.email,
          new Date(meeting.startsAt).toLocaleString("es-ES"),
          String(meeting.status),
          meeting.timezone
        ])}
        title="Reservas"
      />
    </AdminShell>
  );
}
