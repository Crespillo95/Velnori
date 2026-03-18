import { z } from "zod";

import {
  normalizeEmail,
  normalizeLoginIdentifier,
  normalizeOptionalUsername,
  usernamePattern
} from "@/lib/auth/public-auth";

const passwordMessage =
  "La contrasena debe tener al menos 8 caracteres, una mayuscula, una minuscula y un numero.";

export const passwordSchema = z
  .string()
  .min(8, passwordMessage)
  .max(72, "La contrasena no puede superar los 72 caracteres.")
  .refine((value) => /[A-Z]/.test(value), passwordMessage)
  .refine((value) => /[a-z]/.test(value), passwordMessage)
  .refine((value) => /\d/.test(value), passwordMessage);

export const loginCredentialsSchema = z.object({
  emailOrUsername: z
    .string()
    .trim()
    .min(1, "Indica tu email o nombre de usuario.")
    .transform(normalizeLoginIdentifier),
  password: z.string().min(1, "Indica tu contrasena.")
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Indica tu nombre.").max(80, "El nombre es demasiado largo."),
    username: z
      .string()
      .optional()
      .transform((value) => normalizeOptionalUsername(value))
      .refine(
        (value) => value === null || usernamePattern.test(value),
        "Usa entre 3 y 30 caracteres: letras, numeros, punto, guion o guion bajo."
      ),
    email: z
      .string()
      .trim()
      .min(1, "Indica tu email.")
      .email("Introduce un email valido.")
      .transform(normalizeEmail),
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

export const passwordResetRequestSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Indica tu email.")
    .email("Introduce un email valido.")
    .transform(normalizeEmail)
});

export const passwordResetConfirmSchema = z
  .object({
    token: z.string().trim().min(1, "Falta el token de recuperacion."),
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

export type LoginCredentialsValues = z.infer<typeof loginCredentialsSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type PasswordResetRequestValues = z.infer<typeof passwordResetRequestSchema>;
export type PasswordResetConfirmValues = z.infer<typeof passwordResetConfirmSchema>;
