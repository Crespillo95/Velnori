"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

import { useLocale } from "@/components/i18n/locale-provider";
import { RevealStagger, RevealStaggerItem } from "@/components/motion/stagger";
import { cn } from "@/lib/utils";

type FaqItem = { id: string; question: string; answer: string; topic: string };

export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  const { locale } = useLocale();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const copy =
    locale === "en"
      ? {
          body:
            "If you need to solve a specific question before requesting a proposal, use the contact form or WhatsApp.",
          emptyTitle: "There are no published questions right now.",
          footerBody:
            "A clear answer to help you decide without needing a previous call.",
          title: "FAQ"
        }
      : {
          body:
            "Si necesitas resolver una duda concreta antes de pedir propuesta, usa el formulario de contacto o escríbenos por WhatsApp.",
          emptyTitle: "Ahora mismo no hay preguntas publicadas.",
          footerBody:
            "Respuesta clara para ayudarte a decidir sin pasar por una llamada previa.",
          title: "FAQ"
        };

  useEffect(() => {
    setOpenId((current) => {
      if (faqs.length === 0) {
        return null;
      }

      return current && faqs.some((faq) => faq.id === current) ? current : faqs[0].id;
    });
  }, [faqs]);

  const toggleFaq = useCallback((id: string) => {
    setOpenId((current) => (current === id ? null : id));
  }, []);

  if (faqs.length === 0) {
    return (
      <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(11,22,35,0.86),rgba(8,16,26,0.8))] px-5 py-6 shadow-[0_26px_110px_rgba(3,8,15,0.28)] backdrop-blur-2xl sm:px-6 sm:py-7">
        <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">{copy.title}</p>
        <h3 className="mt-4 font-display text-[clamp(1.65rem,4vw,2.2rem)] leading-[0.96] tracking-[-0.045em] text-white">
          {copy.emptyTitle}
        </h3>
        <p className="mt-4 max-w-[56ch] text-sm leading-7 text-white/68">
          {copy.body}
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
            <article
              data-state={open ? "open" : "closed"}
              className={cn(
                "group overflow-hidden rounded-[28px] border shadow-[0_26px_110px_rgba(3,8,15,0.28)] backdrop-blur-2xl transition duration-300",
                open
                  ? "border-[#6fc8da]/16 bg-[linear-gradient(180deg,rgba(12,26,41,0.96),rgba(8,18,29,0.9))]"
                  : "border-white/8 bg-[linear-gradient(180deg,rgba(11,22,35,0.86),rgba(8,16,26,0.8))] hover:-translate-y-0.5 hover:bg-[linear-gradient(180deg,rgba(12,24,38,0.9),rgba(9,19,30,0.84))]"
              )}
            >
              <button
                aria-controls={panelId}
                aria-label={faq.question}
                aria-expanded={open}
                id={buttonId}
                className="flex w-full cursor-pointer items-start justify-between gap-4 rounded-[28px] px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8ee8f4]/55 sm:px-6 sm:py-6"
                onClick={() => toggleFaq(faq.id)}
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

                <span
                  className={cn(
                    "mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition duration-300",
                    open
                      ? "border-[#6fc8da]/18 bg-[#16a3bf]/16 text-[#dff7fb]"
                      : "border-white/10 bg-white/8 text-white/58 group-hover:bg-white/14 group-hover:text-white"
                  )}
                >
                  <ChevronDown className={cn("h-4 w-4 transition duration-300", open ? "rotate-180" : undefined)} />
                </span>
              </button>

              <motion.div
                animate={{
                  height: open ? "auto" : 0,
                  opacity: open ? 1 : 0
                }}
                aria-hidden={!open}
                aria-labelledby={buttonId}
                className="overflow-hidden"
                id={panelId}
                initial={false}
                role="region"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className={cn(
                    "grid gap-4 border-t px-5 py-5 transition duration-300 sm:grid-cols-[1fr_auto] sm:px-6 sm:py-6",
                    open ? "border-white/10" : "border-transparent"
                  )}
                >
                  <p className="max-w-[54ch] text-sm leading-7 text-white/72">{faq.answer}</p>
                  <div className="rounded-[20px] border border-white/10 bg-[#16a3bf]/10 px-4 py-4 sm:max-w-[13rem]">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/38">Velnori-Web</p>
                    <p className="mt-3 text-sm leading-6 text-white/62">
                      {copy.footerBody}
                    </p>
                  </div>
                </div>
              </motion.div>
            </article>
          </RevealStaggerItem>
        );
      })}
    </RevealStagger>
  );
}
