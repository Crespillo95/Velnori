import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre VELNORI-WEB"
        title="Creamos páginas web profesionales, rápidas y de alta calidad para negocios de muchos sectores."
        description="Velnori-Web crea webs para negocios que necesitan una imagen profesional, una estructura clara y una base técnica seria para captar mejor."
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <h2 className="font-display text-4xl">Qué ofrece Velnori-Web</h2>
            <p className="mt-5 text-sm leading-7 text-black/65">
              Diseñamos y desarrollamos webs para restaurantes, clínicas, negocios locales, profesionales, estudios y empresas que necesitan una presencia más seria y mejor resuelta.
            </p>
          </Card>
          <Card className="bg-ink text-ivory">
            <h2 className="font-display text-4xl">Cómo se plantea el proyecto</h2>
            <p className="mt-5 text-sm leading-7 text-white/75">
              Definimos el tipo de web, ordenamos la estructura, desarrollamos la solución y usamos catálogo y demos para ayudarte a elegir mejor desde el principio.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
