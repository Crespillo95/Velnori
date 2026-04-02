import { PortalAccountForm } from "@/components/portal/portal-account-form";
import { PortalPasswordForm } from "@/components/portal/portal-password-form";
import { AppPageHeader } from "@/components/ui/workspace";
import {
  changePortalPasswordAction,
  updatePortalAccountAction
} from "@/lib/actions/portal";
import { getPortalViewer } from "@/lib/portal/queries";

export const dynamic = "force-dynamic";

export default async function PortalAccountPage() {
  const viewer = await getPortalViewer();

  return (
    <div className="grid gap-4">
      <AppPageHeader
        eyebrow="Cuenta"
        description="Actualiza tus datos de contacto, empresa y facturación en una pantalla más clara."
        title="Mi cuenta"
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
      <section className="glass-panel portal-panel rounded-[34px] p-6 sm:p-8">
        <p className="portal-muted text-xs uppercase tracking-[0.28em]">Datos principales</p>
        <h2 className="portal-heading mt-3 font-display text-3xl">Contacto y facturación</h2>
        <p className="portal-copy mt-4 max-w-2xl text-sm leading-7">
          Mantén actualizados los datos que usamos para trabajar contigo y emitir la facturación.
        </p>
        <PortalAccountForm
          action={updatePortalAccountAction}
          defaultValues={{
            name: viewer?.name ?? "",
            phone: viewer?.phone ?? "",
            companyName: viewer?.companyName ?? "",
            taxId: viewer?.taxId ?? "",
            billingAddress: viewer?.clientProfile?.billingAddress ?? "",
            companyLegalName: viewer?.clientProfile?.companyLegalName ?? "",
            vatNumber: viewer?.clientProfile?.vatNumber ?? ""
          }}
          email={viewer?.email ?? ""}
        />
      </section>

      <section className="glass-panel portal-panel rounded-[34px] p-6 sm:p-8">
        <p className="portal-muted text-xs uppercase tracking-[0.28em]">Seguridad</p>
        <h2 className="portal-heading mt-3 font-display text-3xl">Contraseña</h2>
        <p className="portal-copy mt-4 max-w-2xl text-sm leading-7">
          Cambia tu contraseña con verificación segura de la clave actual.
        </p>
        <PortalPasswordForm action={changePortalPasswordAction} />
      </section>
      </div>
    </div>
  );
}
