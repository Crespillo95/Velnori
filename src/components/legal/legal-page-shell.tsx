import type { ReactNode } from "react";

import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";

export function LegalPageShell({
  title,
  description,
  summaryTitle,
  summaryPoints,
  reviewItems,
  children
}: {
  title: string;
  description: string;
  summaryTitle: string;
  summaryPoints: string[];
  reviewItems?: ReadonlyArray<readonly [string, string]>;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        description={description}
        eyebrow="Legal"
        supportLabel="Cobertura"
        supportPoints={summaryPoints}
        supportTitle={summaryTitle}
        title={title}
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="mx-auto grid max-w-5xl gap-6">
            {reviewItems?.length ? (
              <Card className="legal-review-box">
                <div>
                  <p className="legal-review-kicker">Datos legales y operativos</p>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-black/70">
                    Referencia pública de la identidad del titular y de los proveedores que
                    intervienen en la prestación del servicio.
                  </p>
                </div>

                <dl className="legal-meta-grid mt-6">
                  {reviewItems.map(([label, value]) => (
                    <div className="legal-meta-card" key={label}>
                      <dt className="legal-meta-label">{label}</dt>
                      <dd className="legal-meta-value">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            ) : null}

            <Card className="px-6 py-7 sm:px-8 sm:py-10">
              <article className="legal-copy">{children}</article>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
