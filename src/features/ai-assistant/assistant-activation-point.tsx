"use client";

import dynamic from "next/dynamic";

import { isAiAssistantEnabled } from "@/features/ai-assistant/config";

const AiSalesAssistant = dynamic(
  () => import("@/features/ai-assistant/ai-sales-assistant").then((module) => module.AiSalesAssistant),
  {
    ssr: false,
    loading: () => null
  }
);

export function AssistantActivationPoint() {
  if (!isAiAssistantEnabled()) {
    return null;
  }

  return <AiSalesAssistant />;
}
