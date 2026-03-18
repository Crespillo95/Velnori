export const aiAssistantRuntimeConfig = {
  enabled: process.env.NEXT_PUBLIC_AI_ASSISTANT_ENABLED === "true",
  provider: process.env.NEXT_PUBLIC_AI_ASSISTANT_PROVIDER ?? "openai",
  apiUrl: process.env.NEXT_PUBLIC_AI_ASSISTANT_API_URL ?? "/api/ai-assistant",
  previewPath: "/"
} as const;

export function isAiAssistantEnabled() {
  return aiAssistantRuntimeConfig.enabled;
}
