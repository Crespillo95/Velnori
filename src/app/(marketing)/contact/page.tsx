import { ContactForm } from "@/components/marketing/contact-form";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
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
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1fr]">
          <div className="space-y-6">
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Email</p>
              <p className="mt-4 text-lg text-black/70">{siteConfig.email}</p>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Teléfono</p>
              <p className="mt-4 text-lg text-black/70">{siteConfig.phone}</p>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Ubicación</p>
              <p className="mt-4 text-lg text-black/70">{siteConfig.location}</p>
            </Card>
          </div>
          <ContactForm />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
