import { ProjectStatus } from "@prisma/client";
import { z } from "zod";

import { passwordSchema } from "@/lib/auth/schemas";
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

export const activatePortalInviteSchema = z
  .object({
    token: z.string().trim().min(1, "Falta el token de activacion."),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirma tu contrasena.")
  })
  .superRefine((value, ctx) => {
    if (value.password !== value.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "Las contrasenas no coinciden."
      });
    }
  });

export const adminProjectUpdateSchema = z.object({
  projectId: z.string().trim().min(1, "Falta el proyecto."),
  demoPageId: optionalText(120),
  status: z.nativeEnum(ProjectStatus),
  progress: z.coerce.number().int().min(0, "Minimo 0%.").max(100, "Maximo 100%."),
  currentPhase: optionalText(120),
  nextStep: optionalText(220),
  stagingUrl: optionalUrl(),
  launchUrl: optionalUrl(),
  updateTitle: optionalText(120),
  updateMessage: optionalText(2000),
  visibleToClient: z.boolean().optional().default(true)
});

export type AccountProfileValues = z.infer<typeof accountProfileSchema>;
export type PasswordChangeValues = z.infer<typeof passwordChangeSchema>;
export type ActivatePortalInviteValues = z.infer<typeof activatePortalInviteSchema>;
export type AdminProjectUpdateValues = z.infer<typeof adminProjectUpdateSchema>;
