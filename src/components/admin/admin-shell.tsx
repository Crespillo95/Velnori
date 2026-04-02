import { auth } from "@/auth";
import { AdminAppShell } from "@/components/admin/admin-app-shell";
import { logoutAdminAction } from "@/lib/actions/forms";

export async function AdminShell({
  children,
  title,
  description,
  actions
}: {
  children: React.ReactNode;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  const session = await auth();

  return (
    <AdminAppShell
      actions={actions}
      description={description}
      logoutAction={logoutAdminAction}
      title={title}
      user={{
        email: session?.user?.email ?? null,
        name: session?.user?.name ?? null
      }}
    >
      {children}
    </AdminAppShell>
  );
}
