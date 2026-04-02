import { AdminShell } from "@/components/admin/admin-shell";
import { ContractForm } from "@/components/marketing/contract-form";
import { Card } from "@/components/ui/card";
import { submitContractAction } from "@/lib/actions/contract";

export const dynamic = "force-dynamic";

export default function AdminContractPage() {
  return (
    <AdminShell
      title="Contratar"
      description="Flujo interno para dar de alta al cliente, crear el proyecto y dejar preparado el acceso privado desde administracion."
    >
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
        <Card variant="dark">
          <p className="text-xs uppercase tracking-[0.24em] text-white/42">Acceso restringido</p>
          <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
            Usalo solo cuando ya hayas cerrado alcance, precio y condiciones.
          </h2>
          <div className="mt-6 grid gap-3">
            {[
              "Sirve como alta interna una vez confirmas que el proyecto sigue adelante.",
              "Evita cualquier acceso libre desde una URL publica y deja el portal listo desde el minuto uno.",
              "Si el email ya existe como cliente, actualiza sus datos y anade el nuevo proyecto."
            ].map((item) => (
              <div
                className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </Card>

        <ContractForm action={submitContractAction} />
      </div>
    </AdminShell>
  );
}
