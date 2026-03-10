import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { Reveal, RevealText } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/constants/site";

const navigation = [
  { href: "/services", label: "Servicios" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/process", label: "Proceso" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contacto" }
];

const legalLinks = [
  { href: "/legal/privacy", label: "Privacidad" },
  { href: "/legal/legal-notice", label: "Aviso legal" },
  { href: "/legal/cookies", label: "Cookies" }
];

const footerHighlights = [
  "Webs para muchos sectores",
  "Catálogo visual con demos",
  "Proceso claro y profesional",
  "Entrega rápida y cuidada"
];

export function SiteFooter() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-black/10 pb-8 pt-16 sm:mt-20 sm:pb-10 sm:pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(21,157,176,0.1),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(63,112,183,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.14),transparent)]" />

      <div className="container-shell">
        <div className="dark-panel noise-mask overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12 2xl:px-16 2xl:py-14">
          <div className="grid items-start gap-6 xl:grid-cols-12 xl:gap-6 2xl:gap-8">
            <Reveal className="xl:col-span-4 2xl:col-span-4">
              <div>
                <div className="relative h-11 w-[164px] sm:h-12 sm:w-[182px] lg:h-14 lg:w-[212px]">
                  <Image
                    alt="VELNORI logo"
                    className="object-contain object-left"
                    fill
                    sizes="(min-width: 1024px) 212px, (min-width: 640px) 182px, 164px"
                    src="/logo.png"
                  />
                </div>
                <p className="mt-3 text-[10px] uppercase tracking-[0.34em] text-white/42">VELNORI-WEB</p>
                <p className="mt-1 text-sm text-white/64">Marca digital para webs profesionales y demos por sector</p>
              </div>
              <RevealText as="h3" className="mt-5 max-w-[9ch] text-safe font-display text-[clamp(2.55rem,4vw,4.1rem)] leading-[0.92] tracking-[-0.05em] text-white">
                Webs profesionales para negocios reales.
              </RevealText>
              <p className="mt-5 max-w-[34rem] text-sm leading-7 text-white/68">
                Diseñamos y desarrollamos páginas web rápidas, claras y bien construidas para empresas, negocios locales y servicios profesionales.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">Servicio</p>
                  <p className="mt-2 text-sm text-white/78">Diseño, estructura y desarrollo en un único sistema.</p>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">Catálogo</p>
                  <p className="mt-2 text-sm text-white/78">Demos por sector para elegir estilo antes de pedir propuesta.</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/14 bg-white/7 px-5 py-3 text-sm text-white transition hover:border-white/24 hover:bg-white/10"
                  href="/book"
                >
                  Reservar una llamada <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/70 transition hover:border-white/18 hover:text-white"
                  href="/catalogo"
                >
                  Ver catálogo
                </Link>
              </div>
            </Reveal>

            <Reveal className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6 xl:col-span-3 2xl:col-span-3" delay={0.08} preset="card">
              <div className="grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                  <div>
                    <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-white/40">Navegación</p>
                    <div className="space-y-3 text-sm text-white/72">
                      {navigation.map((item) => (
                        <Link className="block transition hover:text-white" href={item.href} key={item.href}>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-white/40">Legal y contacto</p>
                    <div className="space-y-3 text-sm text-white/72">
                      {legalLinks.map((item) => (
                        <Link className="block transition hover:text-white" href={item.href} key={item.href}>
                          {item.label}
                        </Link>
                      ))}
                      <div className="pt-2 text-white/58">
                        <p className="text-safe">{siteConfig.phone}</p>
                        <p className="mt-2 text-safe break-words">{siteConfig.email}</p>
                        <p className="mt-2 text-safe">{siteConfig.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-white/40">Sectores</p>
                  <div className="flex flex-wrap gap-2">
                    {["Restaurantes", "Dentistas", "Electricistas", "Abogados", "Interiorismo"].map((item) => (
                      <span className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs text-white/62" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-5 xl:col-span-5 xl:grid-cols-1 2xl:col-span-5">
              <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-xl sm:p-6" delay={0.16} preset="card">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Cierre</p>
                  <Sparkles className="h-5 w-5 text-[#7bc9df]/80" />
                </div>
                <p className="mt-4 max-w-[15ch] text-safe font-display text-[clamp(2rem,3.1vw,2.95rem)] leading-[0.96] tracking-[-0.04em] text-white">
                  Elige una dirección visual y conviértela en una web profesional.
                </p>
                <p className="mt-4 max-w-[36rem] text-sm leading-7 text-white/72">
                  Velnori-Web une diseño, catálogo y desarrollo para que puedas revisar estilos, escoger una referencia y pedir una propuesta clara para tu negocio.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {footerHighlights.map((item) => (
                    <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/72" key={item}>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#7bc9df]/28 bg-[#159db0]/14 px-5 py-3 text-sm text-[#dff7fb] transition hover:border-[#7bc9df]/44 hover:bg-[#159db0]/20 hover:text-white"
                    href="/quote"
                  >
                    Pedir propuesta <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/62 transition hover:border-white/18 hover:text-white"
                    href="/catalogo"
                  >
                    Ver catálogo
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-10 grid gap-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.28em] text-white/35 sm:grid-cols-2 xl:grid-cols-[1fr_auto_1fr] xl:items-center">
            <p>VELNORI-WEB</p>
            <p className="sm:text-right xl:text-center">Páginas web profesionales para negocios</p>
            <p className="hidden xl:block xl:text-right">Catálogo visual · Demos · Desarrollo</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
