import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";

export default function LegalNoticePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Aviso legal"
        description="Información identificativa del titular del sitio y condiciones básicas de uso."
      />
      <section className="section-space pt-0">
        <div className="container-shell">
          <Card>
            <p className="text-sm leading-8 text-black/65">
              Este sitio es titularidad de VELNORI-WEB. El acceso implica la aceptación de las condiciones de uso, propiedad intelectual y limitaciones de responsabilidad aplicables. Los contenidos, diseños, marcas y desarrollos presentes en la web están protegidos por la normativa vigente y no pueden reutilizarse sin autorización expresa.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
