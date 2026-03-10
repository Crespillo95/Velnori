import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveSettingAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminSettingsPage() {
  const { settings } = await getAdminCollections();

  return (
    <AdminShell title="Ajustes" description="Gestiona datos visibles del sitio, CTAs, integraciones y configuración general.">
      <FormCard title="Guardar ajuste" description="Admite JSON para estructuras como contacto, CTA o configuración de calendario.">
        <form action={saveSettingAction} className="grid gap-4">
          <div className="grid gap-4 lg:grid-cols-3">
            <input className="input-base" name="key" placeholder="Key" required />
            <input className="input-base" name="label" placeholder="Label" required />
            <input className="input-base" name="group" placeholder="Group" required />
          </div>
          <textarea className="textarea-base" name="value" placeholder='{"phone":"+34..."}' required />
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar ajuste
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Key", "Label", "Group", "Value"]}
        rows={settings.map((setting) => [
          setting.key,
          setting.label,
          setting.group,
          JSON.stringify(setting.value)
        ])}
        title="Ajustes actuales"
      />
    </AdminShell>
  );
}
