"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  LoaderCircle,
  RefreshCcw,
  SendHorizonal,
  X
} from "lucide-react";
import { useEffect, useRef } from "react";

import { useAiSalesAssistant } from "@/features/ai-assistant/use-ai-sales-assistant";
import { cn } from "@/lib/utils";

function getFocusableElements(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((element) => !element.hasAttribute("disabled") && element.getAttribute("aria-hidden") !== "true");
}

const surfaceClass =
  "relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,15,26,0.98),rgba(5,11,20,0.98))] shadow-[0_28px_80px_rgba(3,8,15,0.42)] backdrop-blur-2xl sm:rounded-[32px]";

const iconButtonClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/56 transition duration-200 hover:border-white/18 hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/32";

const quickActionClass =
  "group inline-flex items-center rounded-[16px] border border-white/8 bg-[rgba(255,255,255,0.025)] px-3.5 py-2.5 text-left text-[12px] font-medium leading-5 text-white/68 transition duration-200 hover:border-white/16 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/28";

const secondaryActionClass =
  "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/72 transition duration-200 hover:border-white/18 hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/32";

const primaryActionClass =
  "inline-flex items-center gap-2 rounded-full border border-transparent bg-[linear-gradient(135deg,#eef7ff,#d4e9f5)] px-4.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#07131f] shadow-[0_14px_34px_rgba(2,8,17,0.24)] transition duration-200 hover:-translate-y-0.5 hover:brightness-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8eff8]/50";

function getCtaClass(tone: "primary" | "secondary" | "ghost") {
  if (tone === "primary") {
    return primaryActionClass;
  }

  if (tone === "secondary") {
    return secondaryActionClass;
  }

  return "inline-flex items-center gap-2 rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/56 transition duration-200 hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/32";
}

type AiSalesAssistantProps = {
  className?: string;
  defaultOpen?: boolean;
  forcedPathname?: string;
  mode?: "floating" | "inline";
};

export function AiSalesAssistant({
  className,
  defaultOpen = false,
  forcedPathname,
  mode = "floating"
}: AiSalesAssistantProps) {
  const {
    context,
    draft,
    error,
    isOpen,
    messages,
    resetConversation,
    retryLastTurn,
    sendMessage,
    sendQuickAction,
    setDraft,
    setIsOpen,
    status
  } = useAiSalesAssistant({
    defaultOpen,
    forcedPathname,
    mode
  });
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const transcriptRef = useRef<HTMLDivElement | null>(null);
  const isInline = mode === "inline";

  useEffect(() => {
    const transcript = transcriptRef.current;

    if (!transcript) {
      return;
    }

    transcript.scrollTo({
      top: transcript.scrollHeight,
      behavior: "smooth"
    });
  }, [messages, status]);

  useEffect(() => {
    if (isInline || !isOpen) {
      return;
    }

    const previousActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 70);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusableElements = getFocusableElements(panelRef.current);

      if (!focusableElements.length) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [isInline, isOpen, setIsOpen]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(draft);
  }

  function handleComposerKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(draft);
    }
  }

  const panel = (
    <motion.div
      animate={{ opacity: 1, y: 0, scale: 1 }}
      aria-labelledby="ai-assistant-title"
      aria-modal={isInline ? undefined : "true"}
      className={cn(surfaceClass, "flex h-full min-h-0 flex-col", className)}
      exit={{ opacity: 0, y: 18, scale: 0.985 }}
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      ref={panelRef}
      role="dialog"
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(101,161,214,0.16),transparent_26%),radial-gradient(circle_at_82%_8%,rgba(29,77,138,0.18),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.025),transparent_22%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]" />

      <div className="relative flex items-center justify-between gap-3 border-b border-white/8 px-4 py-3.5 sm:px-5">
        <div className="min-w-0 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-[14px] bg-white/[0.05]">
            <Bot className="h-4.5 w-4.5 text-[#d8fbff]" />
          </div>
          <div className="flex items-center gap-2">
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold uppercase tracking-[0.22em] text-white/44">AI Sales Concierge</p>
              <p className="truncate text-xs text-white/34">{context.label}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Reiniciar conversación"
            className={iconButtonClass}
            onClick={resetConversation}
            type="button"
          >
            <RefreshCcw className="h-4.5 w-4.5" />
          </button>
          {!isInline ? (
            <button
              aria-label="Cerrar asistente"
              className={iconButtonClass}
              onClick={() => setIsOpen(false)}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 px-3 py-3 sm:px-4">
          <div
            className="mobile-scroll-row flex h-full min-h-0 flex-col gap-3 overflow-y-auto rounded-[22px] bg-[rgba(255,255,255,0.018)] px-2 py-2 sm:rounded-[24px] sm:px-3 sm:py-3"
            ref={transcriptRef}
          >
            {!messages.length ? (
              <div className="flex min-h-[10rem] items-center justify-center rounded-[20px] bg-[rgba(255,255,255,0.025)] px-5 text-center text-sm leading-7 text-white/52">
                El asistente está listo para iniciarse cuando abras la conversación.
              </div>
            ) : null}

            {messages.map((message) => (
              <div
                className={cn(
                  "max-w-[88%] rounded-[20px] px-3.5 py-3 sm:max-w-[84%] sm:px-4 sm:py-3.5",
                  message.role === "assistant"
                    ? "self-start bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.018))] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]"
                    : "self-end bg-[linear-gradient(135deg,rgba(18,91,121,0.52),rgba(58,118,178,0.28))] text-[#ecf8ff] shadow-[0_16px_36px_rgba(2,8,17,0.14)]"
                )}
                key={message.id}
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/32">
                  {message.role === "assistant" ? "Asistente" : "Tú"}
                </p>
                <p className="mt-1.5 text-[14px] leading-6 text-white/82">{message.content}</p>

                {message.flow?.source === "openai" ? (
                  <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/28">Respuesta libre con IA</p>
                ) : null}

                {message.quickActions?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {message.quickActions.map((action) => (
                      <button
                        className={quickActionClass}
                        key={action.id}
                        onClick={() => void sendQuickAction(action)}
                        type="button"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                ) : null}

                {message.ctas?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {message.ctas.map((action) => (
                      <Link
                        className={getCtaClass(action.tone)}
                        href={action.href}
                        key={action.id}
                      >
                        {action.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {status === "typing" ? (
              <div className="self-start rounded-[20px] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] px-3.5 py-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] sm:px-4 sm:py-3.5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/32">Asistente</p>
                <div className="mt-2 flex items-center gap-2 text-white/62">
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Preparando respuesta útil…</span>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="border-t border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] px-3 py-3 sm:px-4 sm:py-4">
          {error ? (
            <div className="mb-2 flex items-start justify-between gap-3 rounded-[16px] bg-[rgba(245,122,82,0.08)] px-3.5 py-3 text-sm leading-6 text-[#ffd8c8]">
              <p>{error}</p>
              <button
                className={secondaryActionClass}
                onClick={() => void retryLastTurn()}
                type="button"
              >
                Reintentar
              </button>
            </div>
          ) : null}

          <form className="space-y-3" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="ai-assistant-input">
              Escribe tu mensaje
            </label>
            <div className="rounded-[20px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.012))] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <div className="flex items-end gap-2 sm:gap-3">
                <textarea
                  className="block min-h-[54px] max-h-[140px] flex-1 resize-none bg-transparent px-2.5 py-2 text-[14px] leading-6 text-white outline-none transition placeholder:text-white/26"
                  id="ai-assistant-input"
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={handleComposerKeyDown}
                  placeholder="Escribe tu caso o elige una opción del chat."
                  ref={textareaRef}
                  value={draft}
                />
                <button
                  aria-label="Enviar mensaje"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] border border-transparent bg-[linear-gradient(135deg,#eef7ff,#d4e9f5)] text-[#07131f] shadow-[0_14px_30px_rgba(2,8,17,0.22)] transition duration-200 hover:-translate-y-0.5 hover:brightness-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8eff8]/50 disabled:cursor-not-allowed disabled:opacity-55"
                  disabled={!draft.trim() || status === "typing"}
                  type="submit"
                >
                  <SendHorizonal className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-end">
              <button className="text-[11px] font-medium text-white/36 transition hover:text-white" onClick={resetConversation} type="button">
                Reiniciar
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );

  if (isInline) {
    return <div className={cn("h-[min(78vh,860px)] w-full", className)}>{panel}</div>;
  }

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              animate={{ opacity: 1 }}
              aria-label="Cerrar asistente al pulsar fuera"
              className="fixed inset-0 z-[68] bg-[rgba(2,8,15,0.52)] backdrop-blur-[3px]"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              type="button"
            />
            <div className="pointer-events-none fixed inset-x-3 bottom-3 top-[5.2rem] z-[69] sm:inset-x-auto sm:right-6 sm:top-auto sm:h-[min(78vh,780px)] sm:w-[430px]">
              <div className="pointer-events-auto h-full">{panel}</div>
            </div>
          </>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen ? (
          <motion.button
            animate={{ opacity: 1, y: 0, scale: 1 }}
            aria-label="Abrir asistente comercial con IA"
            className="fixed bottom-5 right-4 z-[67] overflow-hidden rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,17,29,0.98),rgba(6,12,22,0.98))] px-4 py-3 text-left text-white shadow-[0_28px_70px_rgba(3,8,15,0.36)] backdrop-blur-2xl transition duration-200 hover:-translate-y-1 hover:border-white/16 sm:right-6 sm:px-4 sm:py-3"
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            onClick={() => setIsOpen(true)}
            ref={triggerRef}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            type="button"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(101,161,214,0.16),transparent_34%),radial-gradient(circle_at_90%_18%,rgba(31,78,136,0.18),transparent_26%)]" />
            <div className="relative flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-[14px] bg-white/[0.05]">
                <Bot className="h-4.5 w-4.5 text-[#d8fbff]" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">Concierge IA</p>
                <p className="mt-1 text-sm leading-none text-white">Abrir chat</p>
              </div>
            </div>
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
