import { ContractForm } from "@/components/marketing/contract-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth";
import { submitContractAction } from "@/lib/actions/contract";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export const metadata = buildNoIndexMetadata({
  title: "Alta interna de cliente y proyecto",
  description:
    "Flujo interno para administración: crea el proyecto y deja preparado el acceso privado del cliente en un solo paso.",
  path: "/contratar"
});

export default async function ContractPage() {
  await requireAdminSession();

  return (
    <>
      <PageHero
        eyebrow="Uso interno"
        title="Da de alta al cliente y deja preparado su portal desde una vista interna protegida."
        description="Este flujo ya no es una URL pública utilizable por terceros. Se usa desde administración para formalizar el alta, crear el proyecto y preparar la activación segura del cliente."
        primaryCta={{ href: "#contract-form", label: "Ir al formulario" }}
        supportLabel="Qué resuelve"
        supportTitle="Onboarding real de cliente, no un registro abierto."
        supportPoints={[
          "Crea el acceso del cliente con rol CLIENT desde una sesión ADMIN.",
          "Abre el proyecto privado con estado inicial y primer update visible.",
          "Prepara la activación segura para definir contraseña y entrar al portal."
        ]}
      />

      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <Card variant="dark">
              <p className="subtle-kicker">Acceso restringido</p>
              <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
                Úsalo solo cuando ya hayas cerrado alcance, precio y condiciones.
              </h2>
              <div className="mt-6 grid gap-3">
                {[
                  "Sirve como alta interna una vez confirmas que el proyecto sigue adelante.",
                  "Evita cualquier acceso libre desde una URL pública y deja el portal listo desde el minuto uno.",
                  "Si el email ya existe como cliente, actualiza sus datos y añade el nuevo proyecto."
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

          <div id="contract-form">
            <ContractForm action={submitContractAction} />
          </div>
        </div>
      </section>
    </>
  );
}
