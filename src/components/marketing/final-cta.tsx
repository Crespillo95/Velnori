import { ArrowUpRight } from "lucide-react";

import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="section-space pb-8 sm:pb-10">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-14 2xl:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(63,112,183,0.22),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(21,157,176,0.16),transparent_26%),radial-gradient(circle_at_78%_62%,rgba(123,201,223,0.1),transparent_22%)]" />
          <div className="relative grid gap-8 xl:grid-cols-12 xl:gap-8 2xl:gap-10">
            <div className="xl:col-span-6">
              <Reveal className="text-[11px] uppercase tracking-[0.32em] text-white/42" preset="metric">
                VELNORI-WEB
              </Reveal>
              <RevealText
                as="h2"
                className="mt-5 max-w-[15ch] font-display text-[clamp(3rem,6vw,5.2rem)] leading-[0.9] tracking-[-0.055em] text-white xl:max-w-[13ch]"
                delay={0.05}
              >
                Si necesitas una página web profesional, rápida y bien hecha, aquí tienes una solución real.
              </RevealText>
            </div>

            <div className="grid gap-5 xl:col-span-6 xl:grid-cols-2">
              <Reveal className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl sm:p-6" delay={0.08} preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Siguiente paso</p>
                <p className="mt-4 text-base leading-8 text-white/74">
                  Reserva una llamada o pide presupuesto. Podemos hacer una web corporativa, una landing de captación, un catálogo sectorial o un rediseño completo según tu negocio.
                </p>
                <RevealCta className="mt-7 flex flex-wrap gap-3" delay={0.12}>
                  <Button href="/book">Reservar llamada</Button>
                  <Button href="/quote" variant="inverted">
                    Pedir presupuesto
                  </Button>
                </RevealCta>
              </Reveal>

              <Reveal className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-xl sm:p-6" delay={0.14} preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Qué puedes pedir</p>
                <div className="mt-4 grid gap-3">
                  {[
                    "Web corporativa, landing o solución por sector",
                    "Diseño profesional con desarrollo rápido y sólido",
                    "Catálogo visual con demos para decidir mejor"
                  ].map((item) => (
                    <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-7 text-white/74" key={item}>
                      {item}
                    </div>
                  ))}
                </div>
                <Reveal className="mt-5 inline-flex items-center gap-2 text-sm text-[#9fe4ee]" delay={0.16} preset="metric">
                  <ArrowUpRight className="h-4 w-4" />
                  Te orientamos hacia la solución más útil para tu negocio
                </Reveal>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
