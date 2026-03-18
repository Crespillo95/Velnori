import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";

export function FinalCta() {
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
                Si necesitas una web profesional para vender mejor tu negocio, aquí tienes un siguiente paso claro.
              </RevealText>
            </div>

            <div className="xl:col-span-5">
              <Reveal className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl sm:p-6" delay={0.08} preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Siguiente paso recomendado</p>
                <p className="mt-4 text-base leading-8 text-white/74">
                  Cuando ya tengas contexto suficiente, entra por propuesta. Si todavía necesitas una confirmación rápida, mantén WhatsApp como alternativa secundaria.
                </p>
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
