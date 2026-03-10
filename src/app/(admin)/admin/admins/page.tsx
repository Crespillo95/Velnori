import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveAdminUserAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminAdminsPage() {
  const { admins } = await getAdminCollections();

  return (
    <AdminShell title="Admins" description="Gestiona usuarios internos con rol y acceso al backoffice.">
      <FormCard title="Nuevo admin" description="Crea usuarios internos con rol administrador o editor.">
        <form action={saveAdminUserAction} className="grid gap-4 lg:grid-cols-2">
          <input className="input-base" name="name" placeholder="Nombre" required />
          <input className="input-base" name="email" placeholder="Email" required type="email" />
          <input className="input-base" name="password" placeholder="Password inicial" required type="password" />
          <select className="input-base" name="roleKey" required>
            <option value="ADMIN">ADMIN</option>
            <option value="EDITOR">EDITOR</option>
          </select>
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Crear usuario
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Nombre", "Email", "Rol", "Alta"]}
        rows={admins.map((admin) => [admin.name, admin.email, admin.role?.key ?? "-", formatDate(admin.createdAt)])}
        title="Usuarios internos"
      />
    </AdminShell>
  );
}
