import { PageHero } from "@/components/marketing/page-hero";
import { FinalCta } from "@/components/marketing/final-cta";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Landing de captación",
    body: "Para negocios que necesitan una página directa, clara y preparada para convertir visitas en contactos o reservas.",
    items: ["Mensaje claro", "Diseño responsive", "Formulario o CTA principal"]
  },
  {
    name: "Web profesional completa",
    body: "Para empresas y marcas que necesitan una presencia más sólida, con más contenido, mejor narrativa y una estructura comercial más completa.",
    items: ["Arquitectura completa", "SEO por página", "Panel o módulos útiles", "Flujo comercial claro"]
  },
  {
    name: "Proyecto a medida",
    body: "Para casos con más complejidad, varios servicios, catálogo por sector, áreas privadas o necesidades de evolución continua.",
    items: ["Alcance modular", "Workflows personalizados", "Soporte evolutivo"]
  }
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Tipos de proyecto"
        title="Qué tipo de web puedes pedir a Velnori-Web según tu negocio y tu objetivo."
        description="Aquí no hay paquetes vacíos. Te ayudamos a identificar si necesitas una landing, una web profesional completa o una solución más específica."
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Card className={index === 1 ? "bg-ink text-ivory" : ""} key={plan.name}>
              <p className={index === 1 ? "text-xs uppercase tracking-[0.24em] text-white/45" : "text-xs uppercase tracking-[0.24em] text-black/45"}>
                Formato recomendado
              </p>
              <h2 className="mt-4 font-display text-[2.6rem] leading-[0.95] tracking-[-0.05em]">{plan.name}</h2>
              <p className={index === 1 ? "mt-4 text-sm leading-7 text-white/75" : "mt-4 text-sm leading-7 text-black/65"}>{plan.body}</p>
              <div className="mt-6 space-y-3">
                {plan.items.map((item) => (
                  <div
                    className={index === 1 ? "rounded-[18px] border border-white/10 px-4 py-3 text-sm text-white/75" : "rounded-[18px] border border-black/10 px-4 py-3 text-sm text-black/65"}
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button href="/quote" variant={index === 1 ? "secondary" : "primary"}>
                  Solicitar propuesta
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
