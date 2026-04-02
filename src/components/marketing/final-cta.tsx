"use client";

import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";

export function FinalCta() {
  const { locale } = useLocale();
  const copy =
    locale === "en"
      ? {
          body:
            "When you already have enough context, go through the proposal route. WhatsApp stays for quick questions; if it is not the right fit or you need to leave context, use contact or the full brief.",
          eyebrow: "Next recommended step",
          items: [
            "Public catalog and demos to validate the level before you contact us.",
            "Visible 6-step process from diagnosis to delivery.",
            "Plans with reference pricing and a clear route back into contracting."
          ],
          title:
            "If you need a professional website to sell your business better, you already have a clear next step."
        }
      : {
          body:
            "Cuando ya tengas contexto suficiente, entra por propuesta. WhatsApp queda para una duda rápida; si no se abre o necesitas dejar contexto, usa contacto o el briefing.",
          eyebrow: "Siguiente paso recomendado",
          items: [
            "Catálogo y demos públicos para validar el nivel antes de contactar.",
            "Proceso visible en 6 pasos desde diagnóstico hasta entrega.",
            "Planes con precio de referencia y vuelta clara a la contratación."
          ],
          title:
            "Si necesitas una web profesional para vender mejor tu negocio, aquí tienes un siguiente paso claro."
        };

  return (
    <section className="section-space pb-8 sm:pb-10">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-14 2xl:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(63,112,183,0.22),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(21,157,176,0.16),transparent_26%),radial-gradient(circle_at_78%_62%,rgba(123,201,223,0.1),transparent_22%)]" />
          <div className="relative grid gap-8 xl:grid-cols-12 xl:gap-8 2xl:gap-10">
            <div className="xl:col-span-7">
              <Reveal className="text-[11px] uppercase tracking-[0.32em] text-white/42" preset="metric">
                VELNORI-WEB
              </Reveal>
              <RevealText
                as="h2"
                className="mt-5 max-w-[15ch] font-display text-[clamp(3rem,6vw,5.2rem)] leading-[0.9] tracking-[-0.055em] text-white xl:max-w-[13ch]"
                delay={0.05}
              >
                {copy.title}
              </RevealText>
            </div>

            <div className="xl:col-span-5">
              <Reveal className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl sm:p-6" delay={0.08} preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.eyebrow}</p>
                <p className="mt-4 text-base leading-8 text-white/74">
                  {copy.body}
                </p>
                <div className="mt-5 grid gap-3">
                  {copy.items.map((item) => (
                    <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-7 text-white/72" key={item}>
                      {item}
                    </div>
                  ))}
                </div>
                <RevealCta className="mt-7 flex flex-wrap gap-3" delay={0.12}>
                  <ProposalCtaGroup quoteVariant="inverted" />
                </RevealCta>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
