"use client";

import { useState } from "react";

import { AiSalesAssistant } from "@/features/ai-assistant/ai-sales-assistant";
import { aiAssistantRuntimeConfig } from "@/features/ai-assistant/config";

const previewScenarios = [
  { label: "Home", pathname: "/" },
  { label: "Catálogo", pathname: "/catalogo" },
  { label: "Sector", pathname: "/catalogo/restaurantes" },
  { label: "Servicio", pathname: "/services/web-corporativa-premium" },
  { label: "Demo", pathname: "/demos/barberias/web-barberia-premium-editorial" },
  { label: "Contacto", pathname: "/contact" },
  { label: "Propuesta", pathname: "/quote" }
] as const;

export function AiSalesAssistantPreview() {
  const [pathname, setPathname] = useState<string>("/");

  return (
    <div className="space-y-5">
      <div className="rounded-[30px] border border-white/12 bg-[linear-gradient(180deg,rgba(7,17,29,0.88),rgba(9,18,31,0.74))] p-5 shadow-[0_30px_100px_rgba(3,8,15,0.34)] backdrop-blur-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/36">Preview control</p>
            <p className="mt-2 font-display text-[1.6rem] leading-[0.94] tracking-[-0.04em] text-white">
              Simula distintos contextos sin activar el widget global
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-white/56">
            Global {aiAssistantRuntimeConfig.enabled ? "on" : "off"}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {previewScenarios.map((scenario) => (
            <button
              className={`rounded-full border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
                pathname === scenario.pathname
                  ? "border-[#6fc8da]/28 bg-[#16a3bf]/12 text-[#e2fcff]"
                  : "border-white/10 bg-white/[0.03] text-white/62 hover:border-white/18 hover:bg-white/[0.06] hover:text-white"
              }`}
              key={scenario.pathname}
              onClick={() => setPathname(scenario.pathname)}
              type="button"
            >
              {scenario.label}
            </button>
          ))}
        </div>
      </div>

      <AiSalesAssistant className="h-[min(82vh,900px)]" forcedPathname={pathname} mode="inline" />
    </div>
  );
}
