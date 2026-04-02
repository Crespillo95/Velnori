import { UserRole } from "@prisma/client";
import { ZodError, z } from "zod";

import {
  normalizeEmail,
  normalizeOptionalUsername,
  usernamePattern
} from "@/lib/auth/public-auth";
import { passwordSchema } from "@/lib/auth/schemas";

const optionalTrimmedString = z.preprocess(
  (value) => (typeof value === "string" ? value.trim() : value),
  z.string().max(120).optional()
);

export const adminUserActionState: AdminUserActionState = {
  status: "idle"
};

export const adminUserTaskState: AdminUserTaskState = {
  status: "idle"
};

export type AdminUserActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, string>;
};

export type AdminUserTaskState = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: Record<string, string>;
};

export const adminUserSchema = z
  .object({
    userId: z.string().trim().optional(),
    name: z
      .string()
      .trim()
      .min(2, "Indica el nombre.")
      .max(80, "El nombre no puede superar los 80 caracteres."),
    email: z
      .string()
      .trim()
      .min(1, "Indica el email.")
      .email("Introduce un email valido.")
      .transform(normalizeEmail),
    username: z
      .string()
      .optional()
      .transform((value) => normalizeOptionalUsername(value))
      .refine(
        (value) => value === null || usernamePattern.test(value),
        "Usa entre 3 y 30 caracteres: letras, numeros, punto, guion o guion bajo."
      ),
    role: z.nativeEnum(UserRole, {
      errorMap: () => ({
        message: "Selecciona un rol valido."
      })
    }),
    companyName: optionalTrimmedString.transform((value) => value || null),
    phone: optionalTrimmedString.transform((value) => value || null),
    taxId: optionalTrimmedString.transform((value) => value || null),
    password: z.string().optional().transform((value) => value?.trim() ?? ""),
    confirmPassword: z.string().optional().transform((value) => value?.trim() ?? "")
  })
  .superRefine((value, ctx) => {
    const isCreate = !value.userId;

    if (isCreate && !value.password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["password"],
        message: "Define una contrasena inicial."
      });
    }

    if (value.confirmPassword && !value.password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["password"],
        message: "Introduce la nueva contrasena antes de confirmarla."
      });
    }

    if (!value.password) {
      return;
    }

    const parsedPassword = passwordSchema.safeParse(value.password);

    if (!parsedPassword.success) {
      for (const issue of parsedPassword.error.issues) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["password"],
          message: issue.message
        });
      }
    }

    if (value.password !== value.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "Las contrasenas no coinciden."
      });
    }
  });

export function buildAdminUserFieldErrors(error: ZodError) {
  return Object.entries(error.flatten().fieldErrors).reduce<Record<string, string[]>>(
    (acc, [field, messages]) => {
      if (messages && messages.length > 0) {
        acc[field] = messages;
      }

      return acc;
    },
    {}
  );
}
