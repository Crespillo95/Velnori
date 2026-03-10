"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { getServiceMeta } from "@/lib/marketing/service-meta";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type ServiceItem = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  coverImage: string;
  category?: { name: string };
};

export function ServicesImmersive({ services }: { services: ServiceItem[] }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState(services[0]?.id);

  useEffect(() => {
    const ctx = gsap.context(() => {
      services.forEach((service) => {
        ScrollTrigger.create({
          trigger: `[data-service-card='${service.id}']`,
          start: "top center+=10%",
          end: "bottom center",
          onEnter: () => setActiveId(service.id),
          onEnterBack: () => setActiveId(service.id)
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [services]);

  const activeService = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <section className="section-space ambient-divider" ref={rootRef}>
      <div className="container-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal className="eyebrow">Servicios</Reveal>
          <RevealText as="h2" className="section-title mt-7 max-w-[10ch] text-balance text-safe">
            Tipos de páginas web para negocios que necesitan diseño profesional y resultados reales.
          </RevealText>
          <Reveal className="body-large mt-6 max-w-xl">
            Aquí puedes ver qué tipo de web hacemos, para qué sirve cada solución y qué enfoque comercial encaja mejor con tu negocio.
          </Reveal>
          {activeService ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="premium-panel mt-10 overflow-hidden p-3 sm:max-w-[34rem] lg:max-w-none"
              initial={{ opacity: 0, y: 20 }}
              key={activeService.id}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[5/6] overflow-hidden rounded-[28px]">
                <Image alt={activeService.name} className="object-cover" fill sizes="40vw" src={activeService.coverImage} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.04),rgba(9,9,11,0.58))]" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/52">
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

            return (
              <motion.a
                className={cn("premium-panel group relative block overflow-hidden p-5 sm:p-7", active ? "translate-x-0" : "translate-x-0 opacity-90")}
                data-service-card={service.id}
                href={`/services/${service.slug}`}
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
                        sizes="30vw"
                        src={service.coverImage}
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">
                      {meta.typeLabel} · {meta.objectiveLabel}
                    </p>
                    <h3 className="mt-4 text-safe font-display text-[clamp(2rem,5vw,2.45rem)] leading-[0.95] tracking-[-0.045em]">
                      {service.name}
                    </h3>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-black/62">{service.shortDescription}</p>
                  </div>
                  <div className="flex justify-start lg:justify-end">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white/55 transition group-hover:-translate-y-1 group-hover:translate-x-1">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                <div className={cn("mt-6 h-px bg-gradient-to-r from-black/12 to-transparent transition", active ? "opacity-100" : "opacity-25")} />
              </motion.a>
            );
          })}
          <Reveal className="pt-2">
            <Button href="/catalogo" variant="secondary">
              Ver catálogo por sectores
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
