import Link from "next/link";
import { UserRole } from "@prisma/client";

import { AdminUserDeleteForm } from "@/components/admin/admin-user-delete-form";
import { AdminShell } from "@/components/admin/admin-shell";
import { FormMessage } from "@/components/auth/form-message";
import { Card } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth";
import { getAdminUsers } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function buildAccessStatus(user: {
  hasPassword: boolean;
  emailVerified: Date | null;
}) {
  if (!user.hasPassword) {
    return "Sin contrasena local";
  }

  if (!user.emailVerified) {
    return "Con acceso local";
  }

  return `Acceso local - email verificado ${formatDate(user.emailVerified)}`;
}

export default async function AdminUsersPage({
  searchParams
}: {
  searchParams?: SearchParams;
}) {
  const params = searchParams ? await searchParams : {};
  const query = getSingleValue(params.q)?.trim() ?? "";
  const status = getSingleValue(params.status);
  const message = getSingleValue(params.message);
  const session = await requireAdminSession();
  const { users, adminCount, totalUsers } = await getAdminUsers(query);
  const clientCount = totalUsers - adminCount;

  return (
    <AdminShell
      description="Gestiona las cuentas reales del sistema sin salir del backoffice: alta, edicion, borrado y control de rol."
      title="Usuarios"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-black/45">Total</p>
          <p className="font-display text-4xl">{totalUsers}</p>
          <p className="text-sm text-black/55">Usuarios reales disponibles en la base de datos.</p>
        </Card>
        <Card className="space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-black/45">Admins</p>
          <p className="font-display text-4xl">{adminCount}</p>
          <p className="text-sm text-black/55">Cuentas con acceso al panel de administracion.</p>
        </Card>
        <Card className="space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-black/45">Clientes</p>
          <p className="font-display text-4xl">{clientCount}</p>
          <p className="text-sm text-black/55">Cuentas con acceso al portal o flujos de cliente.</p>
        </Card>
      </div>

      <Card className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="font-display text-3xl">Directorio de usuarios</h3>
            <p className="mt-2 text-sm leading-7 text-black/60">
              Busca por id, nombre, email, username o empresa. Los admins salen primero y luego se
              ordena por fecha de alta.
            </p>
          </div>
          <Link
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-6 text-sm font-medium text-white shadow-[0_20px_40px_rgba(2,8,17,0.18)] transition hover:-translate-y-0.5 hover:brightness-[1.06]"
            href="/admin/users/new"
          >
            Crear usuario
          </Link>
        </div>

        {message ? <FormMessage message={message} status={status === "success" ? "success" : "error"} /> : null}

        <form className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
          <input
            className="input-base"
            defaultValue={query}
            name="q"
            placeholder="Buscar usuario..."
            type="search"
          />
          <button className="input-base bg-ink text-ivory" type="submit">
            Buscar
          </button>
          <Link className="input-base text-center" href="/admin/users">
            Limpiar
          </Link>
        </form>

        <div className="grid gap-4">
          {users.length ? (
            users.map((user) => {
              const relationSummary = [
                `${user.counts.projects} proyectos`,
                `${user.counts.subscriptions} suscripciones`,
                `${user.counts.invoices} facturas`,
                `${user.counts.accessInvites} invitaciones`
              ].join(" - ");
              const isCurrentAdmin = user.id === session.user.id;
              const isLastAdmin = user.role === UserRole.ADMIN && adminCount <= 1;
              const deleteDisabled = isCurrentAdmin || isLastAdmin;
              const deleteDisabledReason = isCurrentAdmin
                ? "No puedes eliminar tu propia cuenta desde el panel."
                : isLastAdmin
                  ? "No se puede borrar el ultimo administrador activo."
                  : undefined;

              return (
                <div
                  className="rounded-[24px] border border-black/10 bg-white/72 p-5 shadow-[0_14px_44px_rgba(10,10,10,0.06)]"
                  key={user.id}
                >
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="font-display text-3xl leading-none">{user.name}</h4>
                        <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-black/55">
                          {user.role}
                        </span>
                      </div>
                      <div className="grid gap-2 text-sm text-black/62">
                        <p>{user.email}</p>
                        <p>Username: {user.username ?? "Sin definir"}</p>
                        <p>ID: {user.id}</p>
                        <p>Alta: {formatDate(user.createdAt)}</p>
                        <p>Estado: {buildAccessStatus(user)}</p>
                        <p>Empresa: {user.companyName ?? "Sin empresa"}</p>
                        <p>Telefono: {user.phone ?? "Sin telefono"}</p>
                        <p>Relaciones: {relationSummary}</p>
                      </div>
                    </div>

                    <div className="flex min-w-[220px] flex-col items-start gap-3 xl:items-end">
                      <Link
                        className="text-sm font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]"
                        href={`/admin/users/${user.id}`}
                      >
                        Editar usuario
                      </Link>
                      <AdminUserDeleteForm
                        confirmMessage={`Vas a eliminar a ${user.email}. Tambien se eliminaran sus relaciones en cascada (${relationSummary}). Esta accion no se puede deshacer.`}
                        disabled={deleteDisabled}
                        disabledReason={deleteDisabledReason}
                        redirectTo="/admin/users"
                        searchQuery={query}
                        userId={user.id}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-[24px] border border-dashed border-black/14 bg-black/[0.02] px-6 py-10 text-sm text-black/55">
              {query
                ? "No se han encontrado usuarios con ese criterio."
                : "Todavia no hay usuarios en la base de datos."}
            </div>
          )}
        </div>
      </Card>
    </AdminShell>
  );
}
