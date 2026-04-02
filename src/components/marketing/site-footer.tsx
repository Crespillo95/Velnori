"use client";

import { ArrowUpRight } from "lucide-react";

import { CookiePreferencesButton } from "@/components/legal/cookie-consent";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useLocale } from "@/components/i18n/locale-provider";
import { WhatsAppLink } from "@/components/marketing/whatsapp-button";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { getPublicPhone, siteConfig } from "@/lib/constants/site";
import { legalRoutes } from "@/lib/legal/config";
import { getCtaLabels } from "@/lib/marketing/cta";
import { Button } from "@/components/ui/button";

const navigation = {
  en: [
    { href: "/contratar", label: "Hire" },
    { href: "/catalogo", label: "Catalog" },
    { href: "/process", label: "Process" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
    { href: "/login", label: "Client login" }
  ],
  es: [
    { href: "/contratar", label: "Contratar" },
    { href: "/catalogo", label: "Catálogo" },
    { href: "/process", label: "Proceso" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contacto" },
    { href: "/login", label: "Acceso clientes" }
  ]
} as const;

const legalLinks = {
  en: [
    { href: legalRoutes.legalNotice, label: "Legal notice" },
    { href: legalRoutes.privacy, label: "Privacy policy" },
    { href: legalRoutes.cookies, label: "Cookie policy" }
  ],
  es: [
    { href: legalRoutes.legalNotice, label: "Aviso legal" },
    { href: legalRoutes.privacy, label: "Política de privacidad" },
    { href: legalRoutes.cookies, label: "Política de cookies" }
  ]
} as const;

export function SiteFooter() {
  const { locale } = useLocale();
  const ctaLabels = getCtaLabels(locale);
  const phone = getPublicPhone();
  const copy =
    locale === "en"
      ? {
          brandDescription: "Digital brand for professional websites, sector-based catalog, and immersive demos.",
          brandLead: "Professional websites for real businesses.",
          brandSupport:
            "We design and build fast, clear, well-crafted websites for companies, local businesses, and professional services.",
          catalog: "View catalog",
          footerCenter: "Professional websites for businesses",
          footerRight: "Visual catalog · Demos · Development",
          legalAndContact: "Legal and contact",
          navigation: "Navigation",
          nextStep: "Next step",
          nextStepBody:
            "When you already have enough context, use the proposal route. If you still need a quick clarification, keep a direct channel at hand.",
          nextStepSupport:
            "The footer should not reopen a full closing sequence. It keeps the main path and the quick-contact route accessible without competing with the page.",
          shortcutLabel: "Shortcut",
          shortcutTitle: "Move to proposal when the fit is clear."
        }
      : {
          brandDescription: "Marca digital para webs profesionales, catálogo por sectores y demos inmersivas.",
          brandLead: "Webs profesionales para negocios reales.",
          brandSupport:
            "Diseñamos y desarrollamos páginas web rápidas, claras y bien construidas para empresas, negocios locales y servicios profesionales.",
          catalog: "Ver catálogo",
          footerCenter: "Páginas web profesionales para negocios",
          footerRight: "Catálogo visual · Demos · Desarrollo",
          legalAndContact: "Legal y contacto",
          navigation: "Navegación",
          nextStep: "Siguiente paso",
          nextStepBody:
            "Cuando ya tengas contexto, usa propuesta. Si aún necesitas una aclaración rápida, mantén un canal directo a mano.",
          nextStepSupport:
            "El footer no vuelve a abrir otro cierre completo. Deja accesible la vía principal y el contacto rápido sin volver a competir con la página.",
          shortcutLabel: "Cierre rápido",
          shortcutTitle: "Cuando el encaje está claro, la salida es propuesta."
        };

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-black/10 pb-8 pt-16 sm:mt-20 sm:pb-10 sm:pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(21,157,176,0.1),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(63,112,183,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.14),transparent)]" />

      <div className="container-shell">
        <div className="dark-panel noise-mask overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12 2xl:px-16 2xl:py-14">
          <div className="grid items-start gap-6 xl:grid-cols-12 xl:gap-6 2xl:gap-8">
            <Reveal className="xl:col-span-4 2xl:col-span-4">
              <div>
                <p className="font-display text-[0.92rem] font-semibold uppercase tracking-[0.34em] text-white sm:text-[1rem] lg:text-[1.04rem]">
                  VELNORI-WEB
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.24em] text-white/42 sm:text-[10.5px]">
                  {locale === "en" ? "Premium web design and development" : "Diseño y desarrollo web premium"}
                </p>
                <p className="mt-4 text-sm text-white/64">{copy.brandDescription}</p>
              </div>
              <RevealText as="h3" className="mt-5 max-w-[9ch] text-safe font-display text-[clamp(2.55rem,4vw,4.1rem)] leading-[0.92] tracking-[-0.05em] text-white">
                {copy.brandLead}
              </RevealText>
              <p className="mt-5 max-w-[34rem] text-sm leading-7 text-white/68">
                {copy.brandSupport}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <LocalizedLink
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/14 bg-white/7 px-5 py-3 text-sm text-white transition hover:border-white/24 hover:bg-white/10"
                  href="/book"
                >
                  {ctaLabels.book} <ArrowUpRight className="h-4 w-4" />
                </LocalizedLink>
                <LocalizedLink
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/70 transition hover:border-white/18 hover:text-white"
                  href="/catalogo"
                >
                  {copy.catalog}
                </LocalizedLink>
              </div>
            </Reveal>

            <Reveal className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6 xl:col-span-3 2xl:col-span-3" delay={0.08} preset="card">
              <div className="grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                  <div>
                    <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-white/40">{copy.navigation}</p>
                    <div className="space-y-3 text-sm text-white/72">
                      {navigation[locale].map((item) => (
                        <LocalizedLink className="block transition hover:text-white" href={item.href} key={item.href}>
                          {item.label}
                        </LocalizedLink>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-white/40">{copy.legalAndContact}</p>
                    <div className="space-y-3 text-sm text-white/72">
                      {legalLinks[locale].map((item) => (
                        <LocalizedLink className="block transition hover:text-white" href={item.href} key={item.href}>
                          {item.label}
                        </LocalizedLink>
                      ))}
                      <CookiePreferencesButton className="mt-1" />
                      <div className="pt-2 text-white/58">
                        {phone ? <p className="text-safe">{phone}</p> : null}
                        <p className="mt-2 text-safe break-words">{siteConfig.email}</p>
                        <p className="mt-2 text-safe">{siteConfig.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-xl sm:p-6 xl:col-span-5 2xl:col-span-5" delay={0.16} preset="card">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{copy.nextStep}</p>
              <p className="mt-4 max-w-[15ch] text-safe font-display text-[clamp(2rem,3.1vw,2.95rem)] leading-[0.96] tracking-[-0.04em] text-white">
                {copy.nextStepBody}
              </p>
              <p className="mt-4 max-w-[36rem] text-sm leading-7 text-white/72">
                {copy.nextStepSupport}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  className="gap-2 border-[#7bc9df]/28 bg-[#159db0]/14 text-[#dff7fb] hover:border-[#7bc9df]/44 hover:bg-[#159db0]/20 hover:text-white"
                  href="/quote"
                  variant="inverted"
                >
                  {ctaLabels.quote}
                </Button>
                <WhatsAppLink className="text-white/68 hover:text-white" />
              </div>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.28em] text-white/35 sm:grid-cols-2 xl:grid-cols-[1fr_auto_1fr] xl:items-center">
            <p>VELNORI-WEB</p>
            <p className="sm:text-right xl:text-center">{copy.footerCenter}</p>
            <p className="hidden xl:block xl:text-right">{copy.footerRight}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
