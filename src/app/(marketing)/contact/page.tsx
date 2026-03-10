import { ContactForm } from "@/components/marketing/contact-form";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/constants/site";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Habla con VELNORI-WEB si necesitas una página web profesional para tu negocio."
        description="Puedes escribir directamente o reservar una llamada para revisar sector, objetivos, tiempos y la mejor solución web para tu caso."
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">Canales directos</p>
              <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.92] tracking-[-0.05em] text-white">
                Contacto claro para negocios que quieren una web seria.
              </h2>
              <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/72">
                Si ya tienes claro el proyecto, escríbenos. Si necesitas ordenar sector, enfoque o alcance, también podemos revisar eso contigo.
              </p>
              <div className="mt-6 grid gap-3">
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4">
                  <p className="subtle-kicker">Email</p>
                  <p className="mt-3 text-base text-white/88">{siteConfig.email}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4">
                  <p className="subtle-kicker">Teléfono</p>
                  <p className="mt-3 text-base text-white/88">{siteConfig.phone}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4">
                  <p className="subtle-kicker">Ubicación</p>
                  <p className="mt-3 text-base text-white/88">{siteConfig.location}</p>
                </div>
              </div>
            </Card>

            <Card className="border-white/12 bg-[linear-gradient(180deg,rgba(13,27,43,0.88),rgba(9,19,30,0.8))] text-white" variant="dark">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="subtle-kicker">Siguiente paso</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    Revisamos el mensaje, el sector y el nivel de presencia que necesita tu negocio.
                  </p>
                </div>
                <div>
                  <p className="subtle-kicker">Si prefieres llamada</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    Puedes reservar una reunión y aterrizamos juntos el enfoque del proyecto.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/book" variant="inverted">
                  Reservar llamada
                </Button>
                <Button href="/catalogo" variant="ghost">
                  Ver catálogo
                </Button>
              </div>
            </Card>
          </div>
          <ContactForm />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
