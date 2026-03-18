import Link from "next/link";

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
  const contactHref = getSimilarRequestHrefFromQuoteHref(quoteHref, {
    modelName: businessName
  });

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
                <Link className="transition hover:text-white/72" href="/catalogo">
                  Catalogo
                </Link>
                <span>/</span>
                {sector ? (
                  <>
                    {backHref !== "/catalogo" ? (
                      <Link className="transition hover:text-white/72" href={backHref}>
                        {sector}
                      </Link>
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
              <p className="text-[11px] uppercase tracking-[0.32em] text-white/42">Demo del catalogo de Velnori</p>
              <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.9] tracking-[-0.055em] text-white">
                ¿Te encaja algo de este estilo para tu negocio?
              </h2>
              <p className="mt-5 max-w-[46rem] text-sm leading-8 text-white/74 sm:text-base">
                Esta referencia enseña una direccion visual y comercial realista para{" "}
                <span className="text-white">{sector?.toLowerCase() ?? "un negocio premium"}</span>. Si el enfoque te cuadra, preparamos una
                version adaptada a tu oferta, a tu contenido y al siguiente paso que quieras vender.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                  Referencia actual: {businessName}
                </span>
                {sector ? (
                  <span className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                    Sector: {sector}
                  </span>
                ) : null}
                <span className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                  Demo lista para pedir propuesta
                </span>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl sm:p-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#6fc8da]">Siguiente paso recomendado</p>
              <p className="mt-4 text-sm leading-8 text-white/74">
                La accion principal es pedir propuesta con esta referencia como contexto. Mantienes la direccion premium del ejemplo, pero aterrizada a tu negocio
                real, a tu posicionamiento y a tu embudo.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button data-cta="primary-next-step" href={quoteHref}>
                  Pedir propuesta
                </Button>
                <Button href={contactHref} variant="secondary">
                  Contacto
                </Button>
              </div>
              <p className="mt-4 text-sm leading-7 text-white/56">Si todavia necesitas resolver algo antes del briefing, usa contacto como via secundaria.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
