"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useMemo } from "react";
import { motion } from "framer-motion";

import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";
import { Button } from "@/components/ui/button";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { useActiveScrollTarget } from "@/hooks/use-active-scroll-target";
import { getServiceTypeDemoHref } from "@/lib/demo/service-type-demos";
import { getServiceMeta } from "@/lib/marketing/service-meta";
import { cn } from "@/lib/utils";

type ServiceItem = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  coverImage: string;
  category?: { name: string };
};

export function ServicesImmersive({ services }: { services: ServiceItem[] }) {
  const serviceIds = useMemo(() => services.map((service) => service.id), [services]);
  const [activeId] = useActiveScrollTarget({
    items: serviceIds,
    attribute: "data-service-card",
    initialActiveId: services[0]?.id,
    rootMargin: "-34% 0px -34% 0px"
  });

  const activeService = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <section className="section-space ambient-divider">
      <div className="container-shell grid gap-8 sm:gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal className="eyebrow">Servicios</Reveal>
          <RevealText
            as="h2"
            className="section-title-adaptive mt-6 max-w-full text-balance text-safe text-white sm:mt-7 sm:max-w-[12ch] lg:max-w-[10ch]"
          >
            Ejemplos de las líneas donde la web sigue siendo la pieza principal y visible del proyecto.
          </RevealText>
          <Reveal className="body-large mt-5 max-w-[34rem] text-white/72 sm:mt-6 sm:max-w-xl">
            Aquí ves referencias de webs premium y webs conectadas a la operativa. Cuando el proyecto pide paneles, datos o lógica propia, se plantea como sistema a medida y no como una tarjeta genérica más.
          </Reveal>
          {activeService ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="premium-panel mt-8 overflow-hidden p-3 sm:mt-10 sm:max-w-[34rem] lg:max-w-none"
              initial={{ opacity: 0, y: 20 }}
              key={activeService.id}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[5/6] overflow-hidden rounded-[28px]">
                <Image
                  alt={activeService.name}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1280px) 28vw, (min-width: 1024px) 38vw, 100vw"
                  src={activeService.coverImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.04),rgba(9,9,11,0.58))]" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/48">
                    {getServiceMeta(activeService.slug, activeService.category?.name).typeLabel}
                  </p>
                  <h3 className="mt-3 text-safe font-display text-[clamp(2rem,5vw,2.4rem)] leading-[0.94] tracking-[-0.045em] text-white">
                    {activeService.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">{activeService.shortDescription}</p>
                </div>
              </div>
            </motion.div>
          ) : null}
        </div>

        <div className="space-y-6">
          {services.map((service, index) => {
            const active = activeId === service.id;
            const meta = getServiceMeta(service.slug, service.category?.name);
            const primaryHref = getServiceTypeDemoHref(service.slug);

            return (
              <motion.a
                className={cn(
                  "group relative block overflow-hidden rounded-[32px] border p-5 shadow-[0_30px_120px_rgba(3,8,15,0.28)] backdrop-blur-2xl sm:p-7",
                  active
                    ? "border-[#6fc8da]/16 bg-[linear-gradient(180deg,rgba(12,26,41,0.96),rgba(8,18,29,0.9))]"
                    : "border-white/8 bg-[linear-gradient(180deg,rgba(11,22,35,0.86),rgba(8,16,26,0.8))]"
                )}
                data-service-card={service.id}
                href={primaryHref}
                initial={{ opacity: 0, y: 22 }}
                key={service.id}
                transition={{ duration: 0.65, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: "-10% 0px" }}
                whileHover={{ y: -4 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className="grid gap-5 lg:grid-cols-[0.78fr_1.05fr_auto] lg:items-center">
                  <div className="overflow-hidden rounded-[26px]">
                    <div className="relative aspect-[4/3]">
                      <Image
                        alt={service.name}
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                        fill
                        sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 26vw, 100vw"
                        src={service.coverImage}
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">
                      {meta.typeLabel} · {meta.objectiveLabel}
                    </p>
                    <h3 className="mt-4 text-safe font-display text-[clamp(2rem,5vw,2.45rem)] leading-[0.95] tracking-[-0.045em] text-white">
                      {service.name}
                    </h3>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-white/68">{service.shortDescription}</p>
                  </div>
                  <div className="flex justify-start lg:justify-end">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-white/14">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                <div className={cn("mt-6 h-px bg-gradient-to-r from-white/14 to-transparent transition", active ? "opacity-100" : "opacity-25")} />
              </motion.a>
            );
          })}
          <Reveal className="flex flex-wrap gap-3 pt-2">
            <ProposalCtaGroup quoteVariant="ghost" showWhatsApp={false} />
            <Button href="/catalogo" variant="secondary">
              Ver catálogo web
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
