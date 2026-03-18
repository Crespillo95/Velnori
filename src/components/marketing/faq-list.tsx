"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { RevealStagger, RevealStaggerItem } from "@/components/motion/stagger";
import { cn } from "@/lib/utils";

type FaqItem = { id: string; question: string; answer: string; topic: string };

export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  if (faqs.length === 0) {
    return (
      <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(11,22,35,0.86),rgba(8,16,26,0.8))] px-5 py-6 shadow-[0_26px_110px_rgba(3,8,15,0.28)] backdrop-blur-2xl sm:px-6 sm:py-7">
        <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">FAQ</p>
        <h3 className="mt-4 font-display text-[clamp(1.65rem,4vw,2.2rem)] leading-[0.96] tracking-[-0.045em] text-white">
          Ahora mismo no hay preguntas publicadas.
        </h3>
        <p className="mt-4 max-w-[56ch] text-sm leading-7 text-white/68">
          Si necesitas resolver una duda concreta antes de pedir propuesta, usa el formulario de contacto o escríbenos
          por WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <RevealStagger className="grid gap-4" delay={0.06} stagger={0.06}>
      {faqs.map((faq, index) => {
        const open = openId === faq.id;
        const buttonId = `faq-trigger-${faq.id}`;
        const panelId = `faq-panel-${faq.id}`;

        return (
          <RevealStaggerItem key={faq.id} preset="card">
            <motion.article
              className={cn(
                "group overflow-hidden rounded-[28px] border shadow-[0_26px_110px_rgba(3,8,15,0.28)] backdrop-blur-2xl transition duration-300",
                open
                  ? "border-[#6fc8da]/16 bg-[linear-gradient(180deg,rgba(12,26,41,0.96),rgba(8,18,29,0.9))]"
                  : "border-white/8 bg-[linear-gradient(180deg,rgba(11,22,35,0.86),rgba(8,16,26,0.8))] hover:-translate-y-0.5 hover:bg-[linear-gradient(180deg,rgba(12,24,38,0.9),rgba(9,19,30,0.84))]"
              )}
              whileHover={{ y: open ? 0 : -2 }}
            >
              <button
                aria-controls={panelId}
                aria-label={faq.question}
                aria-expanded={open}
                id={buttonId}
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
                onClick={() => setOpenId(open ? null : faq.id)}
                type="button"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/52">
                      {faq.topic}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-white/32">{`0${index + 1}`}</span>
                  </div>
                  <h3 className="mt-4 text-safe font-display text-[clamp(1.65rem,4vw,2.2rem)] leading-[0.96] tracking-[-0.045em] text-white">
                    {faq.question}
                  </h3>
                </div>

                <motion.span
                  animate={{ rotate: open ? 180 : 0, scale: open ? 1.03 : 1 }}
                  className={cn(
                    "mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition duration-300",
                    open
                      ? "border-[#6fc8da]/18 bg-[#16a3bf]/16 text-[#dff7fb]"
                      : "border-white/10 bg-white/8 text-white/58 group-hover:bg-white/14 group-hover:text-white"
                  )}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    animate={{ height: "auto", opacity: 1 }}
                    aria-labelledby={buttonId}
                    className="overflow-hidden"
                    exit={{ height: 0, opacity: 0 }}
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    role="region"
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="grid gap-4 border-t border-white/10 px-5 py-5 sm:grid-cols-[1fr_auto] sm:px-6 sm:py-6">
                      <p className="max-w-[54ch] text-sm leading-7 text-white/72">{faq.answer}</p>
                      <div className="rounded-[20px] border border-white/10 bg-[#16a3bf]/10 px-4 py-4 sm:max-w-[13rem]">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-white/38">Velnori-Web</p>
                        <p className="mt-3 text-sm leading-6 text-white/62">
                          Respuesta clara para ayudarte a decidir sin pasar por una llamada previa.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.article>
          </RevealStaggerItem>
        );
      })}
    </RevealStagger>
  );
}
