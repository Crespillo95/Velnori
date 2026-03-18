import { FormCard } from "@/components/admin/form-card";
import { PortalAccountForm } from "@/components/portal/portal-account-form";
import { PortalPasswordForm } from "@/components/portal/portal-password-form";
import {
  changePortalPasswordAction,
  updatePortalAccountAction
} from "@/lib/actions/portal";
import { getPortalViewer } from "@/lib/portal/queries";

export const dynamic = "force-dynamic";

export default async function PortalAccountPage() {
  const viewer = await getPortalViewer();

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
      <FormCard
        description="Actualiza los datos operativos y fiscales que usamos para trabajar contigo y emitir la facturacion."
        title="Datos de cuenta"
      >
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
      </FormCard>

      <FormCard
        description="Cambia tu contrasena con una verificacion segura de la clave actual."
        title="Seguridad"
      >
        <PortalPasswordForm action={changePortalPasswordAction} />
      </FormCard>
    </div>
  );
}
