import Link from "next/link";
import { UserRole } from "@prisma/client";

import { AdminUserForm } from "@/components/admin/admin-user-form";
import { AdminShell } from "@/components/admin/admin-shell";
import { FormCard } from "@/components/admin/form-card";
import { Card } from "@/components/ui/card";
import { saveManagedUserAction } from "@/lib/actions/admin";

export default async function AdminNewUserPage() {
  return (
    <AdminShell
      description="Da de alta una cuenta real del sistema usando el flujo actual de autenticacion y los roles ya existentes."
      title="Crear usuario"
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.55fr)]">
        <FormCard
          description="Puedes crear admins o clientes. El password se guarda con hash seguro y nunca se muestra de vuelta."
          title="Alta de usuario"
        >
          <AdminUserForm
            action={saveManagedUserAction}
            defaultValues={{
              name: "",
              email: "",
              username: "",
              role: UserRole.CLIENT,
              companyName: "",
              phone: "",
              taxId: ""
            }}
            editing={false}
          />
        </FormCard>

        <Card className="space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-black/45">Criterio</p>
          <h3 className="font-display text-3xl">Implementacion minima y segura</h3>
          <div className="space-y-3 text-sm leading-7 text-black/60">
            <p>Se reutiliza `UserRole` y la autenticacion actual basada en `prisma.user`.</p>
            <p>No se anade un estado activo nuevo porque el modelo real no lo tiene.</p>
            <p>Si necesitas revisar usuarios existentes, vuelve al listado principal.</p>
          </div>
          <Link className="text-sm font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/admin/users">
            Volver a usuarios
          </Link>
        </Card>
      </div>
    </AdminShell>
  );
}
