import { AdminClientsDashboard } from "@/components/admin/admin-clients-dashboard";
import { AdminShell } from "@/components/admin/admin-shell";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AppPageHeader } from "@/components/ui/workspace";
import {
  saveAdminClientProfileAction,
  sendAdminClientActivationInviteAction,
  updateAdminQuoteRequestAction
} from "@/lib/actions/admin-clients";
import {
  activateProjectLifecyclePhaseAction,
  confirmProjectLifecyclePaymentAction,
  createManagedProjectAction,
  savePhaseProposalDefinitionAction,
  sendProjectPhaseProposalAction,
} from "@/lib/actions/project-workflow";
import { getAdminClientWorkspace } from "@/lib/admin/client-workspace";
import { getAdminCollections } from "@/lib/data/queries";
import { getAdminClientIntakeGroups, getAdminPortalClients } from "@/lib/portal/queries";
import { getProjectsWorkspaceRoot } from "@/lib/projects/workspace";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminClientsPage({
  searchParams
}: {
  searchParams?: SearchParams;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const status = getSingleValue(resolvedSearchParams.status);
  const message = getSingleValue(resolvedSearchParams.message);

  try {
    const [workspaceClients, collections, clients, intakeGroups] = await Promise.all([
      getAdminClientWorkspace(),
      getAdminCollections(),
      getAdminPortalClients(),
      getAdminClientIntakeGroups()
    ]);
    const workspaceRoot = getProjectsWorkspaceRoot();
    const availableDemos = collections.demoPages.map((demo) => ({
      id: demo.id,
      businessName: demo.businessName,
      href: buildCanonicalDemoPath(demo.slug, {
        categorySlug: demo.model?.category?.slug,
        sector: demo.sector
      }),
      sector: demo.sector,
      slug: demo.slug
    }));

    return (
      <AdminShell
        actions={
          <>
            <Button href="/admin/users" variant="light">
              Usuarios
            </Button>
            <Button href="/admin/quotes">Presupuestos</Button>
          </>
        }
        description="Conecta clientes, presupuestos y proyectos gestionados desde una sola vista persistente y preparada para escalar."
        title="Clientes"
      >
        <div className="grid gap-6">
          <AppPageHeader
            eyebrow="Clientes"
            title="Clientes y proyectos"
            description="Un solo espacio para localizar al cliente, abrir su proyecto, revisar el estado de acceso y operar sobre presupuesto, workflow y fases."
          />

          {message ? (
            <FormMessage message={message} status={status === "success" ? "success" : "error"} />
          ) : null}

          <AdminClientsDashboard
            activatePhaseAction={activateProjectLifecyclePhaseAction}
            availableDemos={availableDemos}
            clients={workspaceClients}
            confirmPaymentAction={confirmProjectLifecyclePaymentAction}
            createProjectAction={createManagedProjectAction}
            intakeGroups={intakeGroups}
            portalClients={clients}
            saveClientAction={saveAdminClientProfileAction}
            savePhaseDefinitionAction={savePhaseProposalDefinitionAction}
            sendPhaseProposalAction={sendProjectPhaseProposalAction}
            sendInviteAction={sendAdminClientActivationInviteAction}
            updateQuoteAction={updateAdminQuoteRequestAction}
            workspaceRoot={workspaceRoot}
          />
        </div>
      </AdminShell>
    );
  } catch (error) {
    return (
      <AdminShell
        description="La pantalla de clientes no pudo cargar sus datos reales."
        title="Clientes"
      >
        <Card className="space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-black/42">Error</p>
          <h3 className="font-display text-4xl leading-none text-black">
            No se pudo cargar el workspace de clientes.
          </h3>
          <p className="text-sm leading-7 text-black/60">
            Revisa la conexión de base de datos y vuelve a intentarlo. El resto del panel no se ha
            modificado.
          </p>
          {error instanceof Error ? (
            <p className="rounded-[22px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error.message}
            </p>
          ) : null}
        </Card>
      </AdminShell>
    );
  }
}
