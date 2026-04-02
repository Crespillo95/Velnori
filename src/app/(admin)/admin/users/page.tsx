import Link from "next/link";
import { UserRole } from "@prisma/client";

import { AdminActionMenu, AdminActionMenuSection } from "@/components/admin/admin-action-menu";
import { AdminUserDeleteForm } from "@/components/admin/admin-user-delete-form";
import { AdminUserResetForm } from "@/components/admin/admin-user-reset-form";
import { AdminShell } from "@/components/admin/admin-shell";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { AppPageHeader, AppSection, AppStat } from "@/components/ui/workspace";
import { requireAdminSession } from "@/lib/auth";
import { getAdminUsers } from "@/lib/data/queries";
import { buildClientPortalAccessState } from "@/lib/portal/invites";
import { cn, formatDate } from "@/lib/utils";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function buildUsersPageHref(input: { q?: string; access?: string }) {
  const params = new URLSearchParams();

  if (input.q?.trim()) params.set("q", input.q.trim());
  if (input.access && input.access !== "all") params.set("access", input.access);

  const query = params.toString();
  return query ? `/admin/users?${query}` : "/admin/users";
}

function buildUserAccessMeta(user: {
  role: UserRole;
  hasPassword: boolean;
  emailVerified: Date | null;
  latestAccessInvite: {
    id: string;
    email: string;
    createdAt: Date;
    expiresAt: Date;
    sentAt: Date | null;
    acceptedAt: Date | null;
  } | null;
}) {
  if (user.role === UserRole.ADMIN) {
    return {
      key: user.hasPassword ? "active" : "disabled",
      label: user.hasPassword ? "Activo" : "Sin acceso",
      detail: user.hasPassword ? "Acceso interno operativo." : "Cuenta sin contraseña local activa.",
      className: user.hasPassword
        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
        : "border-slate-200 bg-slate-100 text-slate-700"
    };
  }

  const portalAccess = buildClientPortalAccessState({
    emailVerified: user.emailVerified,
    passwordHash: user.hasPassword ? "configured" : null,
    accessInvites: user.latestAccessInvite ? [user.latestAccessInvite] : []
  });

  switch (portalAccess.status) {
    case "ACTIVATED":
      return {
        key: "active",
        label: "Activo",
        detail: portalAccess.detail,
        className: "border-emerald-200 bg-emerald-50 text-emerald-700"
      };
    case "INVITATION_SENT":
      return {
        key: "pending",
        label: "Pendiente activación",
        detail: portalAccess.detail,
        className: "border-sky-200 bg-sky-50 text-sky-700"
      };
    case "INVITATION_EXPIRED":
      return {
        key: "pending",
        label: "Invitación expirada",
        detail: portalAccess.detail,
        className: "border-amber-200 bg-amber-50 text-amber-700"
      };
    default:
      return {
        key: "no-access",
        label: "Sin acceso",
        detail: portalAccess.detail,
        className: "border-slate-200 bg-slate-100 text-slate-700"
      };
  }
}

function matchesAccessFilter(
  accessKey: "all" | "admins" | "clients" | "active" | "pending" | "no-access",
  user: { role: UserRole },
  meta: { key: string }
) {
  if (accessKey === "all") return true;
  if (accessKey === "admins") return user.role === UserRole.ADMIN;
  if (accessKey === "clients") return user.role === UserRole.CLIENT;
  return meta.key === accessKey;
}

export default async function AdminUsersPage({
  searchParams
}: {
  searchParams?: SearchParams;
}) {
  const params = searchParams ? await searchParams : {};
  const query = getSingleValue(params.q)?.trim() ?? "";
  const access = (getSingleValue(params.access)?.trim() ?? "all") as
    | "all"
    | "admins"
    | "clients"
    | "active"
    | "pending"
    | "no-access";
  const status = getSingleValue(params.status);
  const message = getSingleValue(params.message);
  const session = await requireAdminSession();
  const { users: rawUsers, adminCount, totalUsers } = await getAdminUsers(query);
  const users = rawUsers
    .map((user) => ({ ...user, accessMeta: buildUserAccessMeta(user) }))
    .filter((user) => matchesAccessFilter(access, user, user.accessMeta));

  const clientCount = totalUsers - adminCount;
  const activeCount = rawUsers.filter((user) => buildUserAccessMeta(user).key === "active").length;
  const pendingCount = rawUsers.filter((user) => buildUserAccessMeta(user).key === "pending").length;
  const noAccessCount = rawUsers.filter((user) => buildUserAccessMeta(user).key === "no-access").length;

  return (
    <AdminShell
      actions={
        <>
          <Button href="/admin/clients" variant="light">
            Ver clientes
          </Button>
          <Button href="/admin/users/new">Crear usuario</Button>
        </>
      }
      description="Directorio claro de acceso, estado y acciones sensibles por usuario."
      title="Usuarios"
    >
      <div className="grid gap-4">
        <AppPageHeader
          eyebrow="Gestión de acceso"
          title="Usuarios del sistema"
          description="Busca por nombre, email, teléfono o empresa y ejecuta las acciones clave desde una vista más limpia."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <AppStat label="Total" value={totalUsers} />
          <AppStat label="Activos" value={activeCount} />
          <AppStat label="Pendientes" value={pendingCount} />
          <AppStat label="Sin acceso" value={noAccessCount} />
          <AppStat label="Mix" value={`${adminCount}/${clientCount}`} detail="Admins / clientes" />
        </div>

        <AppSection
          description="El listado prioriza el estado de acceso y las acciones operativas más frecuentes."
          eyebrow="Directorio"
          title="Listado de usuarios"
        >
          {message ? (
            <div className="mb-5">
              <FormMessage message={message} status={status === "success" ? "success" : "error"} />
            </div>
          ) : null}

          <form className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_200px_auto_auto]">
            <input
              className="input-base"
              defaultValue={query}
              name="q"
              placeholder="Buscar por nombre, email, teléfono o empresa"
              type="search"
            />
            <select className="input-base" defaultValue={access} name="access">
              <option value="all">Todos</option>
              <option value="active">Activos</option>
              <option value="pending">Pendientes</option>
              <option value="no-access">Sin acceso</option>
              <option value="clients">Clientes</option>
              <option value="admins">Admins</option>
            </select>
            <button className="input-base bg-[#10263b] text-white" type="submit">
              Filtrar
            </button>
            <Link className="input-base text-center" href="/admin/users">
              Limpiar
            </Link>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { key: "all", label: "Todos" },
              { key: "active", label: "Activos" },
              { key: "pending", label: "Pendientes" },
              { key: "no-access", label: "Sin acceso" },
              { key: "clients", label: "Clientes" },
              { key: "admins", label: "Admins" }
            ].map((filter) => (
              <Link
                className={cn(
                  "inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition",
                  access === filter.key
                    ? "border-transparent bg-[#10263b] text-white"
                    : "border-[--app-line] bg-white text-[--app-ink]"
                )}
                href={buildUsersPageHref({ q: query, access: filter.key })}
                key={filter.key}
              >
                {filter.label}
              </Link>
            ))}
          </div>

          <div className="mt-5 grid gap-3">
            {users.length === 0 ? (
              <div className="app-subtle-panel rounded-[22px] px-5 py-6 text-sm text-[--app-copy]">
                {query ? "No se han encontrado usuarios con ese criterio." : "Todavía no hay usuarios en la base de datos."}
              </div>
            ) : (
              users.map((user) => {
                const relationSummary = `${user.counts.projects} proyectos · ${user.counts.accessInvites} invitaciones`;
                const isCurrentAdmin = user.id === session.user.id;
                const isLastAdmin = user.role === UserRole.ADMIN && adminCount <= 1;
                const deleteDisabled = isCurrentAdmin || isLastAdmin;
                const deleteDisabledReason = isCurrentAdmin
                  ? "No puedes eliminar tu propia cuenta desde el panel."
                  : isLastAdmin
                    ? "No se puede borrar el último administrador activo."
                    : undefined;

                return (
                  <article className="app-subtle-panel rounded-[24px] p-5" key={user.id}>
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(220px,0.95fr)_minmax(220px,0.95fr)_minmax(220px,1fr)]">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Link className="text-base font-semibold text-[--app-ink]" href={`/admin/users/${user.id}`}>
                              {user.name}
                            </Link>
                            <span className="rounded-full border border-[--app-line] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[--app-muted]">
                              {user.role}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-[--app-copy]">{user.companyName ?? "Sin empresa"}</p>
                          <p className="mt-1 text-xs text-[--app-muted]">ID {user.id}</p>
                        </div>

                        <div className="text-sm text-[--app-copy]">
                          <p className="font-medium text-[--app-ink]">{user.email}</p>
                          <p className="mt-1">{user.phone ?? "Sin teléfono"}</p>
                          <p className="mt-1">Username: {user.username ?? "Sin definir"}</p>
                        </div>

                        <div className="space-y-2">
                          <span className={cn("inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]", user.accessMeta.className)}>
                            {user.accessMeta.label}
                          </span>
                          <p className="text-sm text-[--app-copy]">{user.accessMeta.detail}</p>
                          <p className="text-sm text-[--app-copy]">{relationSummary}</p>
                          <p className="text-sm text-[--app-copy]">
                            {user.counts.subscriptions} suscripciones · {user.counts.invoices} facturas
                          </p>
                        </div>
                      </div>

                      <div className="flex min-w-[240px] flex-col gap-3">
                        <div className="text-sm text-[--app-copy]">
                          <p>Alta: {formatDate(user.createdAt)}</p>
                          <p className="mt-1">Actualizado: {formatDate(user.updatedAt)}</p>
                          <p className="mt-1">
                            Verificado: {user.emailVerified ? formatDate(user.emailVerified) : "No"}
                          </p>
                        </div>

                        <AdminActionMenu>
                          <AdminActionMenuSection title="Gestionar">
                            <Link
                              className="flex min-h-11 items-center rounded-[16px] px-3 text-sm font-medium text-[#18344d] transition hover:bg-[#eef5fb] hover:text-[#10263b]"
                              href={`/admin/users/${user.id}`}
                            >
                              Editar usuario
                            </Link>
                            {user.role === UserRole.CLIENT ? (
                              <Link
                                className="flex min-h-11 items-center rounded-[16px] px-3 text-sm font-medium text-[#18344d] transition hover:bg-[#eef5fb] hover:text-[#10263b]"
                                href="/admin/clients"
                              >
                                Abrir clientes
                              </Link>
                            ) : null}
                            <AdminUserResetForm compact label="Restablecer usuario" userId={user.id} />
                          </AdminActionMenuSection>
                          <AdminActionMenuSection title="Sensibles">
                            <AdminUserDeleteForm
                              confirmMessage={`Vas a eliminar a ${user.email}. También se eliminarán sus relaciones en cascada (${relationSummary}). Esta acción no se puede deshacer.`}
                              disabled={deleteDisabled}
                              disabledReason={deleteDisabledReason}
                              label="Borrar usuario"
                              redirectTo="/admin/users"
                              searchQuery={query}
                              userId={user.id}
                            />
                          </AdminActionMenuSection>
                        </AdminActionMenu>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </AppSection>
      </div>
    </AdminShell>
  );
}
