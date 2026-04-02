"use client";

import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { Button } from "@/components/ui/button";
import { getSimilarRequestHrefFromQuoteHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type CatalogDemoBridgeProps = {
  businessName: string;
  sector?: string;
  quoteHref: string;
  backHref?: string;
  className?: string;
};

export function CatalogDemoBridge({
  businessName,
  sector,
  quoteHref,
  backHref = "/catalogo",
  className
}: CatalogDemoBridgeProps) {
  const { locale } = useLocale();
  const contactHref = getSimilarRequestHrefFromQuoteHref(quoteHref, {
    modelName: businessName
  });
  const copy =
    locale === "en"
      ? {
          breadcrumb: "Catalog",
          contact: "Contact",
          currentReference: `Current reference: ${businessName}`,
          demoReady: "Demo ready for proposal",
          eyebrow: "Velnori catalog demo",
          heading: "Does this direction fit your business?",
          intro:
            `This reference shows a realistic visual and commercial direction for ${sector?.toLowerCase() ?? "a premium business"}. If the approach fits, we can prepare a version adapted to your offer, your content, and the next step you want to sell.`,
          nextStep: "Recommended next step",
          nextStepBody:
            "The main action is to request a proposal using this reference as context. You keep the premium direction of the example, but adapted to your real business, positioning, and funnel.",
          nextStepSupport:
            "If you still need to clarify something before the brief, use contact as the secondary route.",
          proposal: "Request proposal",
          sector: sector ? `Sector: ${sector}` : null
        }
      : {
          breadcrumb: "Catálogo",
          contact: "Contacto",
          currentReference: `Referencia actual: ${businessName}`,
          demoReady: "Demo lista para pedir propuesta",
          eyebrow: "Demo del catálogo de Velnori",
          heading: "¿Te encaja algo de este estilo para tu negocio?",
          intro:
            `Esta referencia enseña una dirección visual y comercial realista para ${sector?.toLowerCase() ?? "un negocio premium"}. Si el enfoque te cuadra, preparamos una versión adaptada a tu oferta, a tu contenido y al siguiente paso que quieras vender.`,
          nextStep: "Siguiente paso recomendado",
          nextStepBody:
            "La acción principal es pedir propuesta con esta referencia como contexto. Mantienes la dirección premium del ejemplo, pero aterrizada a tu negocio real, a tu posicionamiento y a tu embudo.",
          nextStepSupport:
            "Si todavía necesitas resolver algo antes del briefing, usa contacto como vía secundaria.",
          proposal: "Pedir propuesta",
          sector: sector ? `Sector: ${sector}` : null
        };

  return (
    <section className={cn("px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16", className)}>
      <div className="mx-auto max-w-[1600px]">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,17,29,0.98),rgba(5,12,22,0.94))] px-6 py-8 shadow-[0_36px_120px_rgba(2,8,17,0.36)] sm:px-8 sm:py-10 lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(22,163,191,0.16),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(111,200,218,0.12),transparent_24%)]" />

          <div className="relative grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/38"
              >
                <LocalizedLink className="transition hover:text-white/72" href="/catalogo">
                  {copy.breadcrumb}
                </LocalizedLink>
                <span>/</span>
                {sector ? (
                  <>
                    {backHref !== "/catalogo" ? (
                      <LocalizedLink className="transition hover:text-white/72" href={backHref}>
                        {sector}
                      </LocalizedLink>
                    ) : (
                      <span>{sector}</span>
                    )}
                    <span>/</span>
                  </>
                ) : null}
                <span aria-current="page" className="text-white/62">
                  {businessName}
                </span>
              </nav>
              <Reveal preset="metric" className="mt-4 text-[11px] uppercase tracking-[0.32em] text-white/42">
                {copy.eyebrow}
              </Reveal>
              <RevealText as="h2" className="mt-5 max-w-[14ch] font-display text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.9] tracking-[-0.055em] text-white" delay={0.04}>
                {copy.heading}
              </RevealText>
              <Reveal as="p" className="mt-5 max-w-[46rem] text-sm leading-8 text-white/74 sm:text-base" delay={0.08} preset="text">
                {copy.intro}
              </Reveal>

              <Reveal className="mt-6 flex flex-wrap gap-2.5" delay={0.12} preset="metric">
                <span className="motion-pill rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                  {copy.currentReference}
                </span>
                {copy.sector ? (
                  <span className="motion-pill rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                    {copy.sector}
                  </span>
                ) : null}
                <span className="motion-pill rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                  {copy.demoReady}
                </span>
              </Reveal>
            </div>

            <Reveal className="motion-surface rounded-[28px] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl sm:p-6" delay={0.12} preset="card">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#6fc8da]">{copy.nextStep}</p>
              <p className="mt-4 text-sm leading-8 text-white/74">
                {copy.nextStepBody}
              </p>
              <RevealCta className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button data-cta="primary-next-step" href={quoteHref}>
                  {copy.proposal}
                </Button>
                <Button href={contactHref} variant="secondary">
                  {copy.contact}
                </Button>
              </RevealCta>
              <p className="mt-4 text-sm leading-7 text-white/56">{copy.nextStepSupport}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
