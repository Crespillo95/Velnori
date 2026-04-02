import Link from "next/link";
import { notFound } from "next/navigation";
import { UserRole } from "@prisma/client";

import { AdminUserDeleteForm } from "@/components/admin/admin-user-delete-form";
import { AdminUserResetForm } from "@/components/admin/admin-user-reset-form";
import { AdminUserForm } from "@/components/admin/admin-user-form";
import { AdminShell } from "@/components/admin/admin-shell";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { FormCard } from "@/components/admin/form-card";
import { Card } from "@/components/ui/card";
import { saveManagedUserAction } from "@/lib/actions/admin";
import { requireAdminSession } from "@/lib/auth";
import { getAdminUserById, getAdminUserCounts } from "@/lib/data/queries";
import { buildClientPortalAccessState } from "@/lib/portal/invites";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";

type Params = Promise<{ userId: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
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
      label: user.hasPassword ? "Activo" : "Sin acceso",
      detail: user.hasPassword
        ? "Cuenta interna con acceso operativo."
        : "La cuenta no tiene acceso local operativo.",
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
        label: "Activo",
        detail: portalAccess.detail,
        className: "border-emerald-200 bg-emerald-50 text-emerald-700"
      };
    case "INVITATION_SENT":
      return {
        label: "Pendiente activación",
        detail: portalAccess.detail,
        className: "border-sky-200 bg-sky-50 text-sky-700"
      };
    case "INVITATION_EXPIRED":
      return {
        label: "Invitación expirada",
        detail: portalAccess.detail,
        className: "border-amber-200 bg-amber-50 text-amber-700"
      };
    case "NO_ACCESS":
    default:
      return {
        label: "Sin acceso",
        detail: portalAccess.detail,
        className: "border-slate-200 bg-slate-100 text-slate-700"
      };
  }
}

export default async function AdminUserDetailPage({
  params,
  searchParams
}: {
  params: Params;
  searchParams?: SearchParams;
}) {
  const { userId } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const status = getSingleValue(resolvedSearchParams.status);
  const message = getSingleValue(resolvedSearchParams.message);
  const session = await requireAdminSession();
  const user = await getAdminUserById(userId);

  if (!user) {
    notFound();
  }

  const { adminCount } = await getAdminUserCounts();
  const isCurrentAdmin = user.id === session.user.id;
  const isLastAdmin = user.role === "ADMIN" && adminCount <= 1;
  const deleteDisabled = isCurrentAdmin || isLastAdmin;
  const deleteDisabledReason = isCurrentAdmin
    ? "No puedes eliminar tu propia cuenta desde el panel."
    : isLastAdmin
      ? "No se puede borrar el ultimo administrador activo."
      : undefined;
  const relationSummary = [
    `${user.counts.projects} proyectos`,
    `${user.counts.subscriptions} suscripciones`,
    `${user.counts.invoices} facturas`,
    `${user.counts.accessInvites} invitaciones`,
    `${user.counts.sessions} sesiones`
  ].join(" - ");
  const accessMeta = buildUserAccessMeta(user);

  return (
    <AdminShell
      actions={
        <>
          {user.role === UserRole.CLIENT ? (
            <Button href="/admin/clients" variant="light">
              Ver clientes
            </Button>
          ) : null}
          <Button href="/admin/users" variant="light">
            Volver al listado
          </Button>
        </>
      }
      description="Edita los datos reales del usuario, ajusta su rol y resetea su acceso local de forma segura si hace falta."
      title={user.name}
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.55fr)]">
        <FormCard
          description="Deja la nueva contrasena vacia si no quieres cambiarla. El email y el username se siguen validando como unicos."
          title="Editar usuario"
        >
          {message ? (
            <div className="mb-6">
              <FormMessage message={message} status={status === "success" ? "success" : "error"} />
            </div>
          ) : null}

          <AdminUserForm
            action={saveManagedUserAction}
            defaultValues={{
              userId: user.id,
              name: user.name,
              email: user.email,
              username: user.username ?? "",
              role: user.role,
              companyName: user.companyName ?? "",
              phone: user.phone ?? "",
              taxId: user.taxId ?? ""
            }}
            editing
          />
        </FormCard>

        <div className="grid gap-6">
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Ficha</p>
              <span
                className={cn(
                  "inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
                  accessMeta.className
                )}
              >
                {accessMeta.label}
              </span>
            </div>
            <div className="space-y-3 text-sm leading-7 text-black/62">
              <p>ID: {user.id}</p>
              <p>Alta: {formatDate(user.createdAt)}</p>
              <p>Actualizado: {formatDate(user.updatedAt)}</p>
              <p>Rol actual: {user.role}</p>
              <p>Email verificado: {user.emailVerified ? formatDate(user.emailVerified) : "No"}</p>
              <p>Acceso local: {user.hasPassword ? "Configurado" : "Pendiente"}</p>
              <p>Estado de acceso: {accessMeta.detail}</p>
              <p>Empresa legal: {user.clientProfile?.companyLegalName ?? "Sin dato"}</p>
              <p>VAT: {user.clientProfile?.vatNumber ?? "Sin dato"}</p>
              <p>Tax ID: {user.taxId ?? "Sin dato"}</p>
              <p>Relaciones: {relationSummary}</p>
            </div>
          </Card>

          <Card className="space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-black/45">Acciones</p>
            <div className="space-y-3 text-sm leading-7 text-black/62">
              <p>
                El borrado usa la integridad referencial actual del proyecto. Las entidades ligadas
                al usuario se eliminan en cascada.
              </p>
              <p>
                El restablecimiento reutiliza la infraestructura real del sistema: invitación al
                portal para clientes sin activar o email de reset para cuentas con contraseña.
              </p>
              <p>
                No puedes eliminar el ultimo administrador activo ni quitarte a ti mismo el rol
                ADMIN desde este panel.
              </p>
            </div>
            <AdminUserResetForm userId={user.id} />
            <AdminUserDeleteForm
              confirmMessage={`Vas a eliminar a ${user.email}. Tambien se eliminaran sus relaciones en cascada (${relationSummary}). Esta accion no se puede deshacer.`}
              disabled={deleteDisabled}
              disabledReason={deleteDisabledReason}
              label="Eliminar usuario"
              redirectTo={`/admin/users/${user.id}`}
              userId={user.id}
            />
            <Link className="text-sm font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/admin/users">
              Volver al listado
            </Link>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
