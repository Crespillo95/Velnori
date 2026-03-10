"use client";

import { ArrowUpRight, Bot, Database, Globe2, Layers3, Workflow } from "lucide-react";

import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { RevealStagger, RevealStaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";

const solutionGroups = [
  {
    icon: Globe2,
    label: "Presencia y captación",
    title: "Web corporativa, comercial, e-commerce o catálogo digital.",
    body: "La capa pública que presenta la marca, ordena el mensaje y convierte con claridad."
  },
  {
    icon: Bot,
    label: "IA aplicada",
    title: "Chat personalizado para atención, captación o soporte.",
    body: "Asistencia conectada al negocio para resolver dudas, filtrar leads o ayudar a clientes sin sonar genérica."
  },
  {
    icon: Workflow,
    label: "Automatización",
    title: "Procesos internos conectados para que el equipo gane tiempo.",
    body: "Formularios, agenda, CRM, email, avisos y tareas repetitivas enlazados dentro del mismo flujo."
  },
  {
    icon: Database,
    label: "Datos y apps",
    title: "Bases de datos y aplicaciones a medida cuando la operativa lo pide.",
    body: "Paneles, áreas privadas, herramientas internas o módulos simples adaptados a la realidad del negocio."
  }
];

const useCases = [
  "Chat con IA que responde preguntas frecuentes y precalifica oportunidades.",
  "Facturación, estados y avisos internos conectados con cada paso del servicio.",
  "Base de datos adaptada a clientes, reservas, pedidos, expedientes o catálogos.",
  "Apps internas para el equipo o portales sencillos para clientes cuando hace falta."
];

const connectedFlow = ["Web o e-commerce", "Formularios", "CRM o email", "Agenda", "Facturación", "Panel o app"];

export function BusinessSystemsShowcase() {
  return (
    <section className="section-space ambient-divider pt-0">
      <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:gap-10 2xl:gap-12">
        <div className="space-y-6 xl:pt-4">
          <Reveal className="eyebrow" preset="metric">
            IA y automatización
          </Reveal>
          <RevealText
            as="h2"
            className="section-title-adaptive max-w-full text-balance text-safe text-white sm:max-w-[13ch] xl:max-w-[12ch]"
            delay={0.04}
          >
            La web puede ser el inicio, pero también construimos la operativa digital que hace avanzar el negocio.
          </RevealText>
          <Reveal className="body-large max-w-[42rem] text-white/72" delay={0.08} preset="text">
            Cuando el proyecto lo necesita, Velnori-Web no se queda en la interfaz: conectamos la captación con IA,
            automatizaciones, datos y herramientas a medida para que el sistema completo tenga sentido.
          </Reveal>
          <RevealCta className="flex flex-wrap gap-3" delay={0.12}>
            <Button href="/quote">Pedir solución personalizada</Button>
            <Button href="/book" variant="secondary">
              Reservar llamada
            </Button>
          </RevealCta>
        </div>

        <div className="grid gap-5 xl:grid-cols-12 xl:grid-rows-[minmax(18rem,auto)_minmax(13rem,auto)] 2xl:gap-6">
          <Reveal className="premium-panel relative overflow-hidden p-5 sm:p-6 xl:col-span-12 2xl:p-7" delay={0.08} preset="card">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(123,201,223,0.16),transparent_30%),radial-gradient(circle_at_85%_22%,rgba(97,196,187,0.14),transparent_24%)]" />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Solución por capas</p>
                <Layers3 className="h-5 w-5 text-[#7bc9df]/80" />
              </div>
              <p className="mt-4 max-w-[18ch] text-safe font-display text-[clamp(2rem,3vw,3rem)] leading-[0.95] tracking-[-0.05em] text-white">
                Diseñamos la parte visible y también la que ordena la operativa por dentro.
              </p>
              <RevealStagger className="mt-6 grid gap-3 sm:grid-cols-2" delay={0.12} stagger={0.06}>
                {solutionGroups.map((item) => {
                  const Icon = item.icon;

                  return (
                    <RevealStaggerItem key={item.title} preset="card">
                      <div className="h-full rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/8 text-[#7bc9df]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-white/42">{item.label}</p>
                        <p className="mt-3 text-safe font-display text-[clamp(1.55rem,2.2vw,2.1rem)] leading-[0.96] tracking-[-0.04em] text-white">
                          {item.title}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-white/72">{item.body}</p>
                      </div>
                    </RevealStaggerItem>
                  );
                })}
              </RevealStagger>
            </div>
          </Reveal>

          <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,20,28,0.84),rgba(9,14,19,0.76))] p-5 backdrop-blur-xl sm:p-6 xl:col-span-5 2xl:p-7" delay={0.12} preset="card">
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Casos de uso</p>
            <div className="mt-4 grid gap-3">
              {useCases.map((item) => (
                <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/74" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="rounded-[30px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl sm:p-6 xl:col-span-7 2xl:p-7" delay={0.16} preset="card">
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Sistema conectado</p>
            <p className="mt-4 max-w-[20ch] text-safe font-display text-[clamp(1.95rem,2.6vw,2.85rem)] leading-[0.95] tracking-[-0.05em] text-white">
              Web, CRM, agenda, email y operaciones pueden trabajar como un solo recorrido.
            </p>
            <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/72">
              No proponemos un paquete inflado. Definimos qué piezas hacen falta, en qué orden conviene construirlas y
              cómo se conectan para aportar valor real al negocio.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {connectedFlow.map((item, index) => (
                <div
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3.5 py-2 text-[11px] uppercase tracking-[0.22em] text-white/74"
                  key={item}
                >
                  <span>{item}</span>
                  {index < connectedFlow.length - 1 ? <ArrowUpRight className="h-3.5 w-3.5 text-white/38" /> : null}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
