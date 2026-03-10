"use client";

import { Gauge, Layers3, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Reveal, RevealCta, RevealMetric, RevealText } from "@/components/motion/reveal";
import { RevealStagger, RevealStaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";

const coreValues = [
  {
    icon: Workflow,
    title: "Arquitectura conectada",
    body: "La web no va separada de formularios, agenda, CRM, IA o procesos internos. Todo se plantea como un mismo sistema."
  },
  {
    icon: ShieldCheck,
    title: "Datos y control",
    body: "Bases de datos, paneles y lógica de negocio pensados para trabajar con orden, no con parches que luego limitan."
  },
  {
    icon: Sparkles,
    title: "Experiencia premium",
    body: "La parte visible mantiene nivel alto aunque por detrás haya automatización, integraciones o apps conectadas."
  }
];

const stackItems = ["Next.js 15", "TypeScript", "Prisma + PostgreSQL", "Automatizaciones e integraciones", "Chat IA", "Paneles y apps a medida"];

const systemStats = [
  {
    label: "Web + operativa",
    value: "Conectado",
    body: "La capa pública y la interna pueden convivir en un mismo sistema sin perder claridad."
  },
  {
    label: "Datos",
    value: "Propios",
    body: "La información importante puede vivir en una base pensada para tu forma real de trabajar."
  },
  {
    label: "Escalado",
    value: "Modular",
    body: "Puedes empezar por una web y añadir más capas sin rehacer el proyecto desde cero."
  }
];

export function TechnicalCredibility() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-space ambient-divider">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12 2xl:px-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(123,201,223,0.14),transparent_24%),radial-gradient(circle_at_78%_42%,rgba(97,196,187,0.1),transparent_26%),linear-gradient(145deg,rgba(255,255,255,0.02),transparent_40%,rgba(140,168,197,0.06)_100%)]" />

          <div className="relative grid gap-8 xl:grid-cols-[0.8fr_1.2fr] xl:gap-10 2xl:grid-cols-[0.78fr_1.22fr] 2xl:gap-12">
            <div className="space-y-8 xl:pr-2">
              <Reveal className="section-kicker text-white/42" preset="metric">
                Credibilidad técnica
              </Reveal>
              <RevealText
                as="h2"
                className="max-w-[11ch] text-safe font-display text-[clamp(3rem,6vw,5rem)] leading-[0.9] tracking-[-0.055em] text-white"
                delay={0.04}
              >
                Web, automatización, datos y apps conectadas sobre una base técnica seria.
              </RevealText>
              <Reveal className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg" delay={0.08} preset="text">
                Velnori-Web no se queda en una interfaz bonita. Diseñamos y desarrollamos la parte visible y la lógica que ayuda a captar, atender y operar mejor.
              </Reveal>

              <RevealStagger className="grid gap-4" delay={0.1}>
                {coreValues.map((item) => {
                  const Icon = item.icon;

                  return (
                    <RevealStaggerItem key={item.title} preset="card">
                      <div className="grid gap-3 rounded-[26px] border border-white/10 bg-white/7 px-5 py-5 backdrop-blur-xl sm:grid-cols-[auto_1fr] sm:items-start">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-[#7bc9df]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-safe font-display text-[2rem] leading-[0.95] tracking-[-0.04em] text-white">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-white/74">{item.body}</p>
                        </div>
                      </div>
                    </RevealStaggerItem>
                  );
                })}
              </RevealStagger>

              <RevealCta className="flex flex-wrap gap-3" delay={0.14}>
                <Button href="/quote" variant="inverted">
                  Pedir solución personalizada
                </Button>
                <Button
                  className="border border-white/14 bg-white/8 text-white hover:-translate-y-0.5 hover:bg-white/14 hover:text-white"
                  href="/services"
                  variant="ghost"
                >
                  Ver servicios
                </Button>
              </RevealCta>
            </div>

            <div className="grid gap-5 xl:grid-cols-12 xl:grid-rows-[minmax(15rem,auto)_minmax(13rem,auto)_minmax(12rem,auto)] 2xl:gap-6">
              <Reveal className="relative overflow-hidden rounded-[30px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 backdrop-blur-xl sm:p-6 xl:col-span-5" delay={0.08} preset="card">
                <motion.div
                  animate={reduceMotion ? undefined : { opacity: [0.45, 0.9, 0.45], scale: [1, 1.04, 1] }}
                  className="absolute right-6 top-6 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(21,157,176,0.24),transparent_68%)]"
                  transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Ventaja técnica</p>
                  <Layers3 className="h-5 w-5 text-[#7bc9df]/80" />
                </div>

                <div className="mt-6 grid gap-4">
                  <div className="rounded-[24px] border border-white/10 bg-black/18 p-5">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Lo importante</p>
                    <p className="mt-3 max-w-[15ch] text-safe font-display text-[clamp(2rem,3vw,3rem)] leading-[0.94] tracking-[-0.05em] text-white">
                      La capa visual y la operativa se diseñan juntas para que el negocio no se rompa por detrás.
                    </p>
                    <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/74">
                      No solo diseñamos la interfaz. Dejamos una base preparada para captar, automatizar, ordenar datos y sostener nuevos módulos sin rehacer el proyecto.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { label: "Frontend", body: "Responsive, claro y bien resuelto." },
                      { label: "Automatización", body: "Flujos, avisos y tareas repetitivas conectadas." },
                      { label: "Datos", body: "Base propia, paneles y estructura editable." }
                    ].map((item) => (
                      <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-6 text-white/72" key={item.label}>
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{item.label}</p>
                        <p className="mt-3">{item.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,20,28,0.84),rgba(9,14,19,0.76))] p-5 sm:p-6 xl:col-span-7 xl:row-span-2 2xl:p-7" delay={0.12} preset="card">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Stack</p>
                  <Gauge className="h-5 w-5 text-[#7bc9df]/80" />
                </div>
                <p className="mt-4 max-w-[14ch] text-safe font-display text-[clamp(2rem,2.8vw,3rem)] leading-[0.95] tracking-[-0.04em] text-white">
                  Tecnología actual para webs, integraciones y sistemas que tienen que durar.
                </p>
                <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/72">
                  La base técnica no está separada del diseño. Todo se plantea para que la web, las automatizaciones y los datos se mantengan con facilidad y tengan lógica comercial desde el primer bloque.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {stackItems.map((item) => (
                    <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-6 text-white/76" key={item}>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 xl:grid-cols-3">
                  <div className="rounded-[20px] border border-white/10 bg-black/16 px-4 py-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Captación</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">Web, formularios, agenda o chat conectados para mover oportunidades con claridad.</p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-black/16 px-4 py-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Operativa</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">Facturación, estados, avisos o procesos internos mejor resueltos y menos manuales.</p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-black/16 px-4 py-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Evolución</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">Preparada para añadir nuevas capas, paneles o apps sin romper la base inicial.</p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="xl:col-span-5 xl:row-span-2" delay={0.14} preset="card">
                <div className="h-full rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-xl sm:p-6">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Capacidades</p>
                  <p className="mt-4 max-w-[13ch] font-display text-[clamp(2rem,2.6vw,2.9rem)] leading-[0.95] tracking-[-0.05em] text-white">
                    Lo técnico también tiene que ayudar a vender, atender y gestionar mejor.
                  </p>
                  <div className="mt-6 grid gap-3">
                    {[
                      "Chats o formularios conectados con el flujo comercial real.",
                      "Automatizaciones y estados para tareas repetitivas del equipo.",
                      "Apps internas, paneles o módulos simples cuando la operación lo necesita."
                    ].map((item) => (
                      <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/74" key={item}>
                        {item}
                      </div>
                    ))}
                  </div>
                  <RevealCta className="mt-6 flex flex-wrap gap-3" delay={0.18}>
                    <Button href="/quote" variant="inverted">
                      Pedir solución personalizada
                    </Button>
                    <Button
                      className="border border-white/14 bg-white/8 text-white hover:-translate-y-0.5 hover:bg-white/14 hover:text-white"
                      href="/services"
                      variant="ghost"
                    >
                      Ver servicios
                    </Button>
                  </RevealCta>
                </div>
              </Reveal>

              <Reveal className="xl:col-span-12" delay={0.16} preset="card">
                <div className="grid gap-4 md:grid-cols-3">
                  {systemStats.map((item) => (
                    <div
                      className="rounded-[24px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl sm:p-6"
                      key={item.label}
                    >
                      <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{item.label}</p>
                      <p className="mt-3 font-display whitespace-nowrap text-[clamp(1.85rem,2.35vw,2.45rem)] leading-[0.94] tracking-[-0.05em] text-white">
                        {item.value}
                      </p>
                      <p className="mt-3 max-w-[24rem] text-sm leading-7 text-white/72">{item.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
