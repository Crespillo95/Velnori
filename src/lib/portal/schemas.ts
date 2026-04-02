import {
  PaymentPhaseKey,
  PaymentStatus,
  ProjectPhaseStatus,
  ProjectStatus,
  ProjectWorkflowPhase,
  QuoteStatus
} from "@prisma/client";
import { z } from "zod";

import type { Locale } from "@/lib/i18n/config";
import { getPasswordSchema, passwordSchema } from "@/lib/auth/schemas";
import { isSafeHttpUrl } from "@/lib/security/url";

function optionalText(maxLength: number) {
  return z
    .string()
    .optional()
    .transform((value) => {
      const trimmed = value?.trim();
      return trimmed ? trimmed : null;
    })
    .refine(
      (value) => value === null || value.length <= maxLength,
      `No puede superar los ${maxLength} caracteres.`
    );
}

function optionalUrl() {
  return z
    .string()
    .optional()
    .transform((value) => {
      const trimmed = value?.trim();
      return trimmed ? trimmed : null;
    })
    .refine((value) => value === null || isSafeHttpUrl(value), {
      message: "Introduce una URL valida."
    });
}

function currencyAmount(message: string) {
  return z.coerce
    .number({
      invalid_type_error: message
    })
    .positive(message);
}

export const accountProfileSchema = z.object({
  name: z.string().trim().min(2, "Indica el nombre del contacto.").max(80),
  phone: optionalText(40),
  companyName: optionalText(120),
  taxId: optionalText(60),
  billingAddress: optionalText(300),
  companyLegalName: optionalText(160),
  vatNumber: optionalText(60)
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "Indica tu contrasena actual."),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Confirma la nueva contrasena.")
  })
  .superRefine((value, ctx) => {
    if (value.newPassword !== value.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "Las contrasenas no coinciden."
      });
    }

    if (value.currentPassword === value.newPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["newPassword"],
        message: "La nueva contrasena debe ser distinta a la actual."
      });
    }
  });

export function getActivatePortalInviteSchema(locale: Locale = "es") {
  return z
    .object({
      token: z
        .string()
        .trim()
        .min(1, locale === "en" ? "Activation token is missing." : "Falta el token de activacion."),
      password: getPasswordSchema(locale),
      confirmPassword: z
        .string()
        .min(1, locale === "en" ? "Confirm your password." : "Confirma tu contrasena.")
    })
    .superRefine((value, ctx) => {
      if (value.password !== value.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["confirmPassword"],
          message: locale === "en" ? "Passwords do not match." : "Las contrasenas no coinciden."
        });
      }
    });
}

export const activatePortalInviteSchema = getActivatePortalInviteSchema("es");

export const adminProjectUpdateSchema = z.object({
  projectId: z.string().trim().min(1, "Falta el proyecto."),
  demoPageId: optionalText(120),
  status: z.nativeEnum(ProjectStatus).optional(),
  progress: z.coerce.number().int().min(0, "Minimo 0%.").max(100, "Maximo 100%.").optional(),
  description: optionalText(4000),
  totalPrice: currencyAmount("Indica el importe total del proyecto."),
  currency: z.string().trim().length(3, "Usa una divisa ISO de 3 letras.").transform((value) => value.toUpperCase()),
  requireSequentialPhasePayments: z.boolean().optional().default(true),
  currentPhase: optionalText(120),
  nextStep: optionalText(220),
  stagingUrl: optionalUrl(),
  launchUrl: optionalUrl(),
  updateTitle: optionalText(120),
  updateMessage: optionalText(2000),
  visibleToClient: z.boolean().optional().default(true)
});

export const adminClientProfileSchema = z.object({
  clientId: optionalText(120),
  clientGroupEmail: z.string().trim().email("Indica un email válido para el cliente."),
  name: z.string().trim().min(2, "Indica el nombre del cliente.").max(120),
  email: z.string().trim().email("Indica un email válido."),
  phone: optionalText(40),
  companyName: optionalText(160)
});

export const adminQuoteRequestUpdateSchema = z.object({
  quoteRequestId: z.string().trim().min(1, "Falta el presupuesto."),
  serviceSelection: optionalText(120),
  projectType: z.string().trim().min(3, "Indica el tipo de proyecto.").max(160),
  budgetRange: z.string().trim().min(1, "Indica un presupuesto orientativo.").max(120),
  timeline: optionalText(160),
  objectives: z
    .string()
    .trim()
    .min(20, "Describe mejor el objetivo o alcance.")
    .max(5000, "No puede superar los 5000 caracteres."),
  references: optionalText(5000),
  status: z.nativeEnum(QuoteStatus)
});

export const adminClientAccessInviteSchema = z.object({
  clientUserId: z.string().trim().min(1, "Falta el cliente."),
  email: z.string().trim().email("Indica un email válido."),
  clientName: z.string().trim().min(2, "Indica el nombre del cliente.").max(120),
  companyName: optionalText(160),
  projectLabel: optionalText(160)
});

export const adminProjectCreateSchema = z.object({
  clientUserId: optionalText(120),
  quoteRequestId: optionalText(120),
  contractRequestId: optionalText(120),
  demoPageId: optionalText(120),
  name: z.string().trim().min(3, "Indica el nombre del proyecto.").max(140),
  description: optionalText(4000),
  serviceType: z.string().trim().min(2, "Indica el servicio contratado.").max(120),
  totalPrice: currencyAmount("Indica el importe total."),
  currency: z.string().trim().length(3, "Usa una divisa ISO de 3 letras.").transform((value) => value.toUpperCase()),
  phase1Objective: optionalText(1200),
  phase1FunctionalScope: optionalText(4000),
  phase1TechnicalScope: optionalText(4000),
  phase1Roadmap: optionalText(4000),
  phase1Deliverables: optionalText(4000),
  phase1Exclusions: optionalText(4000),
  phase1Notes: optionalText(4000)
}).superRefine((value, ctx) => {
  if (!value.clientUserId && !value.quoteRequestId && !value.contractRequestId) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["clientUserId"],
      message: "Selecciona un cliente o una solicitud previa."
    });
  }
});

export const adminProjectPhaseSchema = z.object({
  projectId: z.string().trim().min(1, "Falta el proyecto."),
  phaseId: optionalText(120),
  title: z.string().trim().min(3, "Indica el titulo de la fase.").max(120),
  description: z.string().trim().min(10, "Describe el alcance de la fase.").max(4000),
  deliverables: z.string().trim().min(3, "Define al menos un entregable.").max(4000),
  percentage: z.coerce.number().int().min(1, "Minimo 1%.").max(100, "Maximo 100%."),
  amount: currencyAmount("Indica el importe de la fase."),
  orderIndex: z.coerce.number().int().min(1, "Orden minimo 1."),
  status: z.nativeEnum(ProjectPhaseStatus),
  paymentStatus: z.nativeEnum(PaymentStatus),
  clientAccepted: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(false)
});

export const adminProjectWorkflowPhaseSchema = z.object({
  projectId: z.string().trim().min(1, "Falta el proyecto."),
  workflowPhase: z.nativeEnum(ProjectWorkflowPhase),
  updateTitle: optionalText(120),
  updateMessage: optionalText(2000),
  visibleToClient: z.boolean().optional().default(true)
});

export const adminProjectWorkspaceActionSchema = z.object({
  projectId: z.string().trim().min(1, "Falta el proyecto.")
});

export const adminPhaseProposalDefinitionSchema = z.object({
  projectId: z.string().trim().min(1, "Falta el proyecto."),
  phase: z.coerce.number().int().min(1).max(3),
  objective: optionalText(1200),
  functionalScope: optionalText(4000),
  technicalScope: optionalText(4000),
  roadmap: optionalText(4000),
  deliverables: optionalText(4000),
  exclusions: optionalText(4000),
  notes: optionalText(4000)
});

export const clientPhaseAcceptanceSchema = z.object({
  phaseId: z.string().trim().min(1, "Falta la fase."),
  scopeAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Debes confirmar que aceptas el alcance antes de continuar."
    })
  })
});

export const clientPhaseRejectionSchema = z.object({
  phaseId: z.string().trim().min(1, "Falta la fase."),
  feedback: z
    .string()
    .trim()
    .min(10, "Describe al menos de forma breve los cambios que quieres.")
    .max(4000, "No puede superar los 4000 caracteres.")
});

export const clientPhaseApprovalSchema = z.object({
  phaseId: z.string().trim().min(1, "Falta la fase.")
});

export const projectPaymentCheckoutSchema = z.object({
  phaseId: z.string().trim().min(1, "Falta la fase.")
});

export const adminProjectPaymentCreateSchema = z.object({
  projectId: z.string().trim().min(1, "Falta el proyecto."),
  phaseId: z.string().trim().min(1, "Falta la fase."),
  concept: z.string().trim().min(3, "Indica el concepto del pago.").max(160),
  amount: currencyAmount("Indica un importe valido."),
  currency: z
    .string()
    .trim()
    .length(3, "Usa una divisa ISO de 3 letras.")
    .transform((value) => value.toUpperCase()),
  paymentPhaseKey: z.nativeEnum(PaymentPhaseKey),
  dueAt: z
    .string()
    .optional()
    .transform((value) => value?.trim() || null)
    .refine((value) => value === null || !Number.isNaN(Date.parse(value)), {
      message: "Indica una fecha de vencimiento valida."
    })
    .refine((value) => value === null || new Date(value).getTime() > Date.now(), {
      message: "La fecha de vencimiento debe estar en el futuro."
    }),
  sendEmail: z.boolean().optional().default(true)
});

export const adminProjectPaymentResendSchema = z.object({
  paymentId: z.string().trim().min(1, "Falta el pago."),
  sendEmail: z.boolean().optional().default(true)
});

export type AccountProfileValues = z.infer<typeof accountProfileSchema>;
export type PasswordChangeValues = z.infer<typeof passwordChangeSchema>;
export type ActivatePortalInviteValues = z.infer<typeof activatePortalInviteSchema>;
export type AdminProjectUpdateValues = z.infer<typeof adminProjectUpdateSchema>;
export type AdminClientProfileValues = z.infer<typeof adminClientProfileSchema>;
export type AdminQuoteRequestUpdateValues = z.infer<typeof adminQuoteRequestUpdateSchema>;
export type AdminClientAccessInviteValues = z.infer<typeof adminClientAccessInviteSchema>;
export type AdminProjectCreateValues = z.infer<typeof adminProjectCreateSchema>;
export type AdminProjectPhaseValues = z.infer<typeof adminProjectPhaseSchema>;
export type AdminProjectWorkflowPhaseValues = z.infer<typeof adminProjectWorkflowPhaseSchema>;
export type AdminProjectWorkspaceActionValues = z.infer<typeof adminProjectWorkspaceActionSchema>;
export type AdminPhaseProposalDefinitionValues = z.infer<typeof adminPhaseProposalDefinitionSchema>;
export type AdminProjectPaymentCreateValues = z.infer<typeof adminProjectPaymentCreateSchema>;
export type AdminProjectPaymentResendValues = z.infer<typeof adminProjectPaymentResendSchema>;
