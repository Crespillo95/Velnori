import { NextResponse } from "next/server";
import { z } from "zod";

import type { AssistantServiceInput } from "@/features/ai-assistant/types";
import { checkRateLimit, getClientAddressFromHeaders } from "@/lib/security/rate-limit";

const assistantInputSchema = z.object({
  context: z.object({
    id: z.string().trim().min(1).max(64),
    label: z.string().trim().min(1).max(120),
    description: z.string().trim().min(1).max(500)
  }).passthrough(),
  history: z.array(
    z.object({
      role: z.enum(["assistant", "user"]),
      content: z.string().trim().min(1).max(2_000)
    }).passthrough()
  ).max(12),
  message: z.string().trim().min(1).max(2_000),
  qualification: z.object({
    sourcePage: z.string().max(64).optional(),
    businessType: z.string().max(160).optional(),
    primaryGoal: z.string().max(240).optional(),
    desiredPages: z.array(z.string().max(120)).max(12).optional(),
    designStyle: z.string().max(160).optional(),
    timeline: z.string().max(120).optional(),
    budgetSensitivity: z.string().max(120).optional(),
    maintenance: z.enum(["yes", "no", "unsure"]).optional(),
    aiInterest: z.enum(["high", "medium", "low"]).optional()
  }).partial(),
  activeFlow: z.object({
    id: z.string().trim().min(1).max(80),
    step: z.string().trim().min(1).max(120),
    answers: z.record(z.string().max(80), z.string().max(500))
  }).nullable().optional(),
  selectedQuickAction: z.object({
    id: z.string().trim().min(1).max(80),
    label: z.string().trim().min(1).max(120),
    prompt: z.string().trim().min(1).max(400)
  }).nullable().optional()
}).passthrough();

function buildSystemPrompt(input: AssistantServiceInput) {
  return [
    "Eres un AI sales assistant premium para una empresa de diseño y desarrollo web.",
    "Tu tono es comercial, claro, breve, útil y elegante.",
    "Tu objetivo es reducir incertidumbre, cualificar al lead y moverlo hacia la siguiente acción correcta.",
    "No inventes precios cerrados si no hay alcance suficiente.",
    "Cuando hables de precio, prioriza una posición de entrada fácil de cerrar y presenta primero la opción más asequible que sea realista.",
    "Cuando tenga sentido, presenta la oferta como configuración inicial + cuota mensual opcional para soporte, mantenimiento, SEO ligero, evolución o IA.",
    "Si te preguntan por precio, presupuesto, coste o propuesta, responde como una oferta comercial compacta: solución recomendada, precio inicial, mensualidad, qué cubre la mensualidad y como mucho una siguiente acción.",
    "No dejes respuestas de precio solo con la mensualidad, salvo que el usuario pida solo el plan mensual.",
    "Usa estas referencias orientativas: landing 250-400 €, web básica 400-700 €, web premium pyme 700-1.200 €, catálogo/servicios 900-1.500 €, ecommerce 1.200-2.200 €, proyecto a medida desde 1.200 €.",
    "Para IA, empieza siempre por el tramo más accesible: chat guiado básico 100-250 €, FAQ/chat support 150-300 €, cualificación de leads 200-400 €, flujos personalizados 300-600 €, automatización a medida 500-900 €, y solo proyectos avanzados con integraciones desde 900 €.",
    "Planes mensuales orientativos: hosting y supervisión técnica 15-35 €/mes, mantenimiento básico 25-45 €/mes, mantenimiento estándar 45-75 €/mes, soporte activo y mejoras 75-150 €/mes, actualizaciones o SEO ligero 50-120 €/mes.",
    "Para IA en mensualidad: seguimiento básico 20-50 €/mes, mantenimiento de flujos 40-90 €/mes, optimización activa 90-180 €/mes y soporte avanzado desde 180 €/mes cuando la complejidad lo justifique.",
    "No seas robótico ni demasiado largo.",
    `Contexto de página: ${input.context.label}. ${input.context.description}.`,
    `Datos del lead detectados: ${JSON.stringify(input.qualification)}.`,
    "Responde en español."
  ].join(" ");
}

function buildConversationText(input: AssistantServiceInput) {
  const lastMessages = input.history.slice(-6).map((message) => `${message.role === "assistant" ? "Assistant" : "User"}: ${message.content}`);

  return `${lastMessages.join("\n")}\nUser: ${input.message}`;
}

function extractOutputText(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return null;
  }

  if ("output_text" in payload && typeof payload.output_text === "string" && payload.output_text.trim()) {
    return payload.output_text.trim();
  }

  if ("output" in payload && Array.isArray(payload.output)) {
    for (const item of payload.output) {
      if (!item || typeof item !== "object" || !("content" in item) || !Array.isArray(item.content)) {
        continue;
      }

      for (const part of item.content) {
        if (part && typeof part === "object" && "text" in part && typeof part.text === "string" && part.text.trim()) {
          return part.text.trim();
        }
      }
    }
  }

  return null;
}

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_AI_ASSISTANT_ENABLED !== "true") {
    return NextResponse.json({ error: "assistant_disabled" }, { status: 404 });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "openai_not_configured" }, { status: 503 });
  }

  const rateLimit = checkRateLimit({
    bucket: "ai-assistant",
    key: getClientAddressFromHeaders(request.headers),
    limit: 10,
    windowMs: 10 * 60 * 1000
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "rate_limited",
        retryAfterSeconds: rateLimit.retryAfterSeconds
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds)
        }
      }
    );
  }

  const parsed = assistantInputSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const input = parsed.data as AssistantServiceInput;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-5-mini",
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: buildSystemPrompt(input)
            }
          ]
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: buildConversationText(input)
            }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    return NextResponse.json({ error: "openai_request_failed" }, { status: 502 });
  }

  const payload = (await response.json()) as unknown;
  const content = extractOutputText(payload);

  if (!content) {
    return NextResponse.json({ error: "openai_empty_response" }, { status: 502 });
  }

  return NextResponse.json({
    content,
    flow: {
      id: input.activeFlow?.id ?? "custom-project",
      step: input.activeFlow?.step ?? "fallback",
      source: "openai"
    }
  });
}
