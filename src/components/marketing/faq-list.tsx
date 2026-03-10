"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { RevealStagger, RevealStaggerItem } from "@/components/motion/stagger";
import { cn } from "@/lib/utils";

type FaqItem = { id: string; question: string; answer: string; topic: string };

export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <RevealStagger className="grid gap-4" delay={0.06} stagger={0.06}>
      {faqs.map((faq, index) => {
        const open = openId === faq.id;

        return (
          <RevealStaggerItem key={faq.id} preset="card">
            <motion.article
              className={cn(
                "group overflow-hidden rounded-[28px] border shadow-[0_22px_60px_rgba(16,20,24,0.05)] backdrop-blur-xl transition duration-300",
                open ? "border-black/10 bg-white/84" : "border-black/7 bg-white/66 hover:-translate-y-0.5 hover:bg-white/78"
              )}
              whileHover={{ y: open ? 0 : -2 }}
            >
              <button
                aria-expanded={open}
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
                onClick={() => setOpenId(open ? null : faq.id)}
                type="button"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-black/8 bg-white/54 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-black/46">
                      {faq.topic}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-black/32">{`0${index + 1}`}</span>
                  </div>
                  <h3 className="mt-4 text-safe font-display text-[clamp(1.65rem,4vw,2.2rem)] leading-[0.96] tracking-[-0.045em] text-ink">
                    {faq.question}
                  </h3>
                </div>

                <motion.span
                  animate={{ rotate: open ? 180 : 0, scale: open ? 1.03 : 1 }}
                  className={cn(
                    "mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition duration-300",
                    open
                      ? "border-black/10 bg-ink text-ivory"
                      : "border-black/8 bg-white/56 text-black/58 group-hover:bg-white/84 group-hover:text-ink"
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
                    className="overflow-hidden"
                    exit={{ height: 0, opacity: 0 }}
                    initial={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="grid gap-4 border-t border-black/8 px-5 py-5 sm:grid-cols-[1fr_auto] sm:px-6 sm:py-6">
                      <p className="max-w-[54ch] text-sm leading-7 text-black/66">{faq.answer}</p>
                      <div className="rounded-[20px] border border-black/8 bg-[linear-gradient(180deg,rgba(214,191,154,0.16),rgba(255,255,255,0.62))] px-4 py-4 sm:max-w-[13rem]">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-black/38">Velnori-Web</p>
                        <p className="mt-3 text-sm leading-6 text-black/60">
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
