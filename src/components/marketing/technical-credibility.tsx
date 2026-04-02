"use client";

import { Gauge, Layers3, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealMetric, RevealText } from "@/components/motion/reveal";
import { RevealStagger, RevealStaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { getCtaLabels } from "@/lib/marketing/cta";

export function TechnicalCredibility() {
  const { locale } = useLocale();
  const ctaLabels = getCtaLabels(locale);
  const reduceMotion = useReducedMotion();
  const coreValues =
    locale === "en"
      ? [
          {
            icon: Workflow,
            title: "Well-resolved architecture",
            body: "The website, forms, and useful integrations are planned coherently so everything works without unnecessary layers."
          },
          {
            icon: ShieldCheck,
            title: "Maintainable base",
            body: "The technical layer is built to last, stay editable, and avoid patches that later constrain the project."
          },
          {
            icon: Sparkles,
            title: "Premium experience",
            body: "The visible layer keeps a high standard and strong commercial clarity without falling into empty effects or needless complexity."
          }
        ]
      : [
          {
            icon: Workflow,
            title: "Arquitectura bien resuelta",
            body: "La web, los formularios y las integraciones útiles se plantean con coherencia para que todo funcione sin capas innecesarias."
          },
          {
            icon: ShieldCheck,
            title: "Base mantenible",
            body: "La parte técnica se construye para durar, editarse con orden y evitar parches que luego limitan el proyecto."
          },
          {
            icon: Sparkles,
            title: "Experiencia premium",
            body: "La parte visible mantiene nivel alto y buena lectura comercial sin caer en efectos o complejidad gratuita."
          }
        ];
  const stackItems =
    locale === "en"
      ? ["Next.js 15", "TypeScript", "Prisma + PostgreSQL", "Careful responsive design", "Forms and integrations", "Base ready to grow"]
      : ["Next.js 15", "TypeScript", "Prisma + PostgreSQL", "Responsive cuidado", "Formularios e integraciones", "Base preparada para crecer"];
  const systemStats =
    locale === "en"
      ? [
          {
            label: "Visible process",
            value: "6 steps",
            body: "The path from diagnosis to delivery is public, so the project does not begin in an opaque zone."
          },
          {
            label: "Contracting",
            value: "Visible pricing",
            body: "Plans and extras have a public baseline to guide scope and avoid a conversation that starts completely blind."
          },
          {
            label: "Catalog",
            value: "Open demos",
            body: "There is a catalog and browsable demos to review the visual standard and commercial logic before requesting a proposal."
          }
        ]
      : [
          {
            label: "Proceso visible",
            value: "6 pasos",
            body: "El recorrido desde diagnóstico hasta entrega está publicado para que el proyecto no empiece en una zona opaca."
          },
          {
            label: "Contratación",
            value: "Precios visibles",
            body: "Los planes y extras tienen una base pública para orientar alcance y evitar una conversación completamente a ciegas."
          },
          {
            label: "Catálogo",
            value: "Demos abiertas",
            body: "Hay catálogo y demos navegables para revisar el nivel visual y la lógica comercial antes de pedir propuesta."
          }
        ];
  const copy =
    locale === "en"
      ? {
          capabilities: "Capabilities",
          catalog: "Catalog",
          contracting: "Contracting",
          leadGeneration: "Lead generation",
          leadGenerationBody: "Websites, forms, and CTAs connected to move opportunities clearly.",
          mainBody:
            "Velnori-Web does not stop at a beautiful interface. We design and build a clear, fast, maintainable base, with integrations only when they genuinely improve the project.",
          mainTitle:
            "A serious technical base so the website looks right, works right, and does not fall short as it grows.",
          maintenance: "Maintenance",
          maintenanceBody:
            "Structure and content prepared to be edited without turning every change into unnecessary friction.",
          nextSupport:
            "The visual layer and the technical base are designed together to avoid a website that looks good but breaks under real use.",
          process: "Visible process",
          resolved: "What matters",
          section: "Technical credibility",
          stack: "Stack",
          stackBody:
            "The technical base is not separated from the design. Everything is planned so the site stays easy to maintain and commercially clear from the first block.",
          stackTitle:
            "Current technology for websites and integrations that need to last.",
          supportCards: [
            { label: "Frontend", body: "Responsive, clear, and well resolved." },
            { label: "Content", body: "Hierarchy, messaging, and CTAs designed to sell better." },
            { label: "Integrations", body: "Forms, scheduling, or useful connections when they are truly needed." }
          ],
          valueCards: [
            "Forms and lead capture connected to the real commercial flow.",
            "Responsive properly resolved across mobile, tablet, and desktop.",
            "Extra integrations or modules only when operations really need them."
          ],
          valueTitle:
            "The technical layer also has to help you sell better and support the project with structure.",
          web: "Website",
          webBody: "Clear, commercial, visually strong interface.",
          growth: "Growth",
          growthBody: "Prepared to add real improvements without breaking the initial base."
        }
      : {
          capabilities: "Capacidades",
          catalog: "Catálogo",
          contracting: "Contratación",
          leadGeneration: "Captación",
          leadGenerationBody: "Web, formularios y CTA conectados para mover oportunidades con claridad.",
          mainBody:
            "Velnori-Web no se queda en una interfaz bonita. Diseñamos y desarrollamos una base clara, rápida y mantenible, con integraciones solo cuando realmente mejoran el proyecto.",
          mainTitle:
            "Base técnica seria para que la web se vea bien, funcione bien y no se quede corta al crecer.",
          maintenance: "Mantenimiento",
          maintenanceBody:
            "Estructura y contenido preparados para editar sin convertir cada cambio en una complicación.",
          nextSupport:
            "La parte visual y la base técnica se diseñan juntas para evitar una web bonita pero frágil.",
          process: "Proceso visible",
          resolved: "Lo importante",
          section: "Credibilidad técnica",
          stack: "Stack",
          stackBody:
            "La base técnica no está separada del diseño. Todo se plantea para que la web se mantenga con facilidad y tenga lógica comercial desde el primer bloque.",
          stackTitle:
            "Tecnología actual para webs e integraciones que tienen que durar.",
          supportCards: [
            { label: "Frontend", body: "Responsive, claro y bien resuelto." },
            { label: "Contenido", body: "Jerarquía, mensajes y CTA pensados para vender mejor." },
            { label: "Integraciones", body: "Formularios, agenda o conexiones útiles cuando hacen falta." }
          ],
          valueCards: [
            "Formularios y captación conectados con el flujo comercial real.",
            "Responsive bien resuelto en móvil, tablet y desktop.",
            "Integraciones o módulos extra solo cuando la operación lo necesita."
          ],
          valueTitle:
            "Lo técnico también tiene que ayudar a vender mejor y sostener el proyecto con orden.",
          web: "Web",
          webBody: "Interfaz clara, comercial y visualmente potente.",
          growth: "Evolución",
          growthBody: "Preparada para añadir mejoras reales sin romper la base inicial."
        };

  return (
    <section className="section-space ambient-divider">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12 2xl:px-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(123,201,223,0.14),transparent_24%),radial-gradient(circle_at_78%_42%,rgba(97,196,187,0.1),transparent_26%),linear-gradient(145deg,rgba(255,255,255,0.02),transparent_40%,rgba(140,168,197,0.06)_100%)]" />

          <div className="relative grid gap-8 xl:grid-cols-[0.8fr_1.2fr] xl:gap-10 2xl:grid-cols-[0.78fr_1.22fr] 2xl:gap-12">
            <div className="space-y-8 xl:pr-2">
              <Reveal className="section-kicker text-white/42" preset="metric">
                {copy.section}
              </Reveal>
              <RevealText
                as="h2"
                className="max-w-[11ch] text-safe font-display text-[clamp(3rem,6vw,5rem)] leading-[0.9] tracking-[-0.055em] text-white"
                delay={0.04}
              >
                {copy.mainTitle}
              </RevealText>
              <Reveal className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg" delay={0.08} preset="text">
                {copy.mainBody}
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
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{copy.resolved}</p>
                    <p className="mt-3 max-w-[15ch] text-safe font-display text-[clamp(2rem,3vw,3rem)] leading-[0.94] tracking-[-0.05em] text-white">
                      {copy.nextSupport}
                    </p>
                    <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/74">
                      No solo diseñamos la interfaz. Dejamos una base preparada para captar, mantenerse bien y añadir mejoras sin inflar el proyecto desde el principio.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {copy.supportCards.map((item) => (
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
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.stack}</p>
                  <Gauge className="h-5 w-5 text-[#7bc9df]/80" />
                </div>
                <p className="mt-4 max-w-[14ch] text-safe font-display text-[clamp(2rem,2.8vw,3rem)] leading-[0.95] tracking-[-0.04em] text-white">
                  {copy.stackTitle}
                </p>
                <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/72">
                  {copy.stackBody}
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
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{copy.leadGeneration}</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">{copy.leadGenerationBody}</p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-black/16 px-4 py-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{copy.maintenance}</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">{copy.maintenanceBody}</p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-black/16 px-4 py-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{copy.growth}</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">{copy.growthBody}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="xl:col-span-5 xl:row-span-2" delay={0.14} preset="card">
                <div className="h-full rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-xl sm:p-6">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.capabilities}</p>
                  <p className="mt-4 max-w-[13ch] font-display text-[clamp(2rem,2.6vw,2.9rem)] leading-[0.95] tracking-[-0.05em] text-white">
                    {copy.valueTitle}
                  </p>
                  <div className="mt-6 grid gap-3">
                    {copy.valueCards.map((item) => (
                      <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/74" key={item}>
                        {item}
                      </div>
                    ))}
                  </div>
                  <RevealCta className="mt-6 flex flex-wrap gap-3" delay={0.18}>
                    <Button href="/quote" variant="inverted">
                      {ctaLabels.quote}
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
