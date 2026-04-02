import { z } from "zod";

import type { Locale } from "@/lib/i18n/config";
import {
  normalizeEmail,
  normalizeLoginIdentifier,
  normalizeOptionalUsername,
  usernamePattern
} from "@/lib/auth/public-auth";

function getMessages(locale: Locale = "es") {
  return locale === "en"
    ? {
        confirmPassword: "Confirm your password.",
        email: "Enter your email.",
        emailOrUsername: "Enter your email or username.",
        invalidEmail: "Enter a valid email address.",
        longName: "The name is too long.",
        longPassword: "The password cannot be longer than 72 characters.",
        missingResetToken: "Recovery token is missing.",
        name: "Enter your name.",
        password:
          "The password must be at least 8 characters long and include an uppercase letter, a lowercase letter, and a number.",
        passwordField: "Enter your password.",
        passwordMismatch: "Passwords do not match.",
        username:
          "Use 3 to 30 characters: letters, numbers, dots, hyphens, or underscores."
      }
    : {
        confirmPassword: "Confirma tu contrasena.",
        email: "Indica tu email.",
        emailOrUsername: "Indica tu email o nombre de usuario.",
        invalidEmail: "Introduce un email valido.",
        longName: "El nombre es demasiado largo.",
        longPassword: "La contrasena no puede superar los 72 caracteres.",
        missingResetToken: "Falta el token de recuperacion.",
        name: "Indica tu nombre.",
        password:
          "La contrasena debe tener al menos 8 caracteres, una mayuscula, una minuscula y un numero.",
        passwordField: "Indica tu contrasena.",
        passwordMismatch: "Las contrasenas no coinciden.",
        username:
          "Usa entre 3 y 30 caracteres: letras, numeros, punto, guion o guion bajo."
      };
}

export function getPasswordSchema(locale: Locale = "es") {
  const messages = getMessages(locale);

  return z
    .string()
    .min(8, messages.password)
    .max(72, messages.longPassword)
    .refine((value) => /[A-Z]/.test(value), messages.password)
    .refine((value) => /[a-z]/.test(value), messages.password)
    .refine((value) => /\d/.test(value), messages.password);
}

export function getLoginCredentialsSchema(locale: Locale = "es") {
  const messages = getMessages(locale);

  return z.object({
    emailOrUsername: z
      .string()
      .trim()
      .min(1, messages.emailOrUsername)
      .transform(normalizeLoginIdentifier),
    password: z.string().min(1, messages.passwordField)
  });
}

export function getRegisterSchema(locale: Locale = "es") {
  const messages = getMessages(locale);

  return z
    .object({
      name: z.string().trim().min(2, messages.name).max(80, messages.longName),
      username: z
        .string()
        .optional()
        .transform((value) => normalizeOptionalUsername(value))
        .refine((value) => value === null || usernamePattern.test(value), messages.username),
      email: z
        .string()
        .trim()
        .min(1, messages.email)
        .email(messages.invalidEmail)
        .transform(normalizeEmail),
      password: getPasswordSchema(locale),
      confirmPassword: z.string().min(1, messages.confirmPassword)
    })
    .superRefine((value, ctx) => {
      if (value.password !== value.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["confirmPassword"],
          message: messages.passwordMismatch
        });
      }
    });
}

export function getPasswordResetRequestSchema(locale: Locale = "es") {
  const messages = getMessages(locale);

  return z.object({
    identifier: z
      .string()
      .trim()
      .min(1, messages.emailOrUsername)
      .transform(normalizeLoginIdentifier)
  });
}

export function getPasswordResetConfirmSchema(locale: Locale = "es") {
  const messages = getMessages(locale);

  return z
    .object({
      token: z.string().trim().min(1, messages.missingResetToken),
      password: getPasswordSchema(locale),
      confirmPassword: z.string().min(1, messages.confirmPassword)
    })
    .superRefine((value, ctx) => {
      if (value.password !== value.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["confirmPassword"],
          message: messages.passwordMismatch
        });
      }
    });
}

export const passwordSchema = getPasswordSchema("es");
export const loginCredentialsSchema = getLoginCredentialsSchema("es");
export const registerSchema = getRegisterSchema("es");
export const passwordResetRequestSchema = getPasswordResetRequestSchema("es");
export const passwordResetConfirmSchema = getPasswordResetConfirmSchema("es");

export type LoginCredentialsValues = z.infer<typeof loginCredentialsSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type PasswordResetRequestValues = z.infer<typeof passwordResetRequestSchema>;
export type PasswordResetConfirmValues = z.infer<typeof passwordResetConfirmSchema>;
