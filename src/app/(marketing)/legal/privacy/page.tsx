import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Política de privacidad"
        description="Información base sobre tratamiento de datos, formularios, reuniones y comunicaciones."
      />
      <section className="section-space pt-0">
        <div className="container-shell">
          <Card>
            <p className="text-sm leading-8 text-black/65">
              VELNORI-WEB trata los datos enviados mediante formularios con la finalidad de responder consultas, elaborar propuestas y gestionar reuniones. La base legitimadora es el consentimiento del interesado y la ejecución de medidas precontractuales. Los datos no se ceden a terceros salvo obligación legal o proveedores técnicos necesarios para correo, hosting, calendario o almacenamiento. Puede ejercer sus derechos escribiendo a hola@velnori-web.com.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
