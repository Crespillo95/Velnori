"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { buildWelcomeReply } from "@/features/ai-assistant/flow-router";
import { resolveAssistantPageContext } from "@/features/ai-assistant/context-registry";
import { mergeQualification } from "@/features/ai-assistant/qualification";
import { createAssistantService } from "@/features/ai-assistant/service";
import type {
  AssistantFlowState,
  AssistantMessage,
  AssistantQuickAction,
  AssistantReply,
  AssistantService,
  AssistantServiceInput,
  LeadQualification
} from "@/features/ai-assistant/types";

function createMessageId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function createAssistantMessage(reply: AssistantReply): AssistantMessage {
  return {
    id: createMessageId(),
    role: "assistant",
    content: reply.content,
    createdAt: new Date().toISOString(),
    ctas: reply.ctas,
    quickActions: reply.quickActions,
    flow: reply.flow
  };
}

function createUserMessage(content: string): AssistantMessage {
  return {
    id: createMessageId(),
    role: "user",
    content,
    createdAt: new Date().toISOString()
  };
}

function createWelcomeMessage(context: ReturnType<typeof resolveAssistantPageContext>): AssistantMessage {
  return createAssistantMessage(buildWelcomeReply(context));
}

function createContextShiftMessage(context: ReturnType<typeof resolveAssistantPageContext>): AssistantMessage {
  return {
    id: createMessageId(),
    role: "assistant",
    content: `He cambiado el contexto a ${context.label.toLowerCase()}. ${context.description} Si quieres, adapto la conversación a esta página.`,
    createdAt: new Date().toISOString(),
    ctas: context.ctas,
    quickActions: context.quickActions
  };
}

type UseAiSalesAssistantOptions = {
  defaultOpen?: boolean;
  forcedPathname?: string;
  mode?: "floating" | "inline";
};

export function useAiSalesAssistant({
  defaultOpen = false,
  forcedPathname,
  mode = "floating"
}: UseAiSalesAssistantOptions = {}) {
  const pathname = usePathname();
  const activePathname = forcedPathname ?? pathname ?? "/";
  const context = resolveAssistantPageContext(activePathname);
  const serviceRef = useRef<AssistantService | null>(null);
  const previousContextIdRef = useRef(context.id);
  const failedRequestRef = useRef<{ prompt: string; history: AssistantMessage[]; selectedQuickAction?: AssistantQuickAction | null } | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>(mode === "inline" ? [createWelcomeMessage(context)] : []);
  const [qualification, setQualification] = useState<LeadQualification>({ sourcePage: context.id });
  const [activeFlow, setActiveFlow] = useState<AssistantFlowState | null>(null);
  const [draft, setDraft] = useState("");
  const [isOpen, setIsOpen] = useState(mode === "inline" || defaultOpen);
  const [status, setStatus] = useState<"idle" | "typing" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  if (!serviceRef.current) {
    serviceRef.current = createAssistantService();
  }

  useEffect(() => {
    if (mode === "inline") {
      setIsOpen(true);
    }
  }, [mode]);

  useEffect(() => {
    if (!isOpen || messages.length > 0) {
      return;
    }

    setMessages([createWelcomeMessage(context)]);
    setQualification({ sourcePage: context.id });
    setActiveFlow(null);
  }, [context, isOpen, messages.length]);

  useEffect(() => {
    if (previousContextIdRef.current === context.id) {
      return;
    }

    previousContextIdRef.current = context.id;

    if (mode === "inline") {
      setMessages([createWelcomeMessage(context)]);
      setQualification({ sourcePage: context.id });
      setActiveFlow(null);
      setDraft("");
      setError(null);
      setStatus("idle");
      return;
    }

    setQualification((current) => ({
      ...current,
      sourcePage: context.id
    }));
    setError(null);
    setStatus("idle");

    if (!isOpen) {
      setMessages([]);
      return;
    }

    setMessages((current) => (current.length ? [...current, createContextShiftMessage(context)] : [createWelcomeMessage(context)]));
  }, [context, isOpen, mode]);

  async function requestReply(prompt: string, history: AssistantMessage[], selectedQuickAction?: AssistantQuickAction | null) {
    const service = serviceRef.current;

    if (!service) {
      return;
    }

    const input: AssistantServiceInput = {
      context,
      history,
      message: prompt,
      qualification,
      activeFlow,
      selectedQuickAction
    };

    setStatus("typing");
    setError(null);
    failedRequestRef.current = { prompt, history, selectedQuickAction };

    try {
      const reply = await service.reply(input);

      setQualification((current) => mergeQualification(current, reply.qualificationDelta ?? {}, context.id));
      setActiveFlow(reply.nextFlow ?? null);
      setMessages((current) => [...current, createAssistantMessage(reply)]);
      setStatus("idle");
      failedRequestRef.current = null;
    } catch {
      setStatus("error");
      setError("No he podido generar la siguiente respuesta. Puedes reintentar sin perder el contexto.");
    }
  }

  async function sendMessage(rawMessage: string) {
    const message = rawMessage.trim();

    if (!message || status === "typing") {
      return;
    }

    const userMessage = createUserMessage(message);
    const nextHistory = [...messages, userMessage];

    setMessages(nextHistory);
    setDraft("");

    await requestReply(message, nextHistory);
  }

  async function sendQuickAction(action: AssistantQuickAction) {
    if (status === "typing") {
      return;
    }

    const userMessage = createUserMessage(action.label);
    const nextHistory = [...messages, userMessage];

    setMessages(nextHistory);
    setDraft("");

    await requestReply(action.prompt, nextHistory, action);
  }

  async function retryLastTurn() {
    if (!failedRequestRef.current || status === "typing") {
      return;
    }

    await requestReply(
      failedRequestRef.current.prompt,
      failedRequestRef.current.history,
      failedRequestRef.current.selectedQuickAction
    );
  }

  function resetConversation() {
    setMessages([createWelcomeMessage(context)]);
    setQualification({ sourcePage: context.id });
    setActiveFlow(null);
    setDraft("");
    setError(null);
    setStatus("idle");
    failedRequestRef.current = null;
  }

  return {
    context,
    draft,
    error,
    isOpen,
    messages,
    qualification,
    activeFlow,
    sendMessage,
    sendQuickAction,
    resetConversation,
    retryLastTurn,
    setDraft,
    setIsOpen,
    status
  };
}
