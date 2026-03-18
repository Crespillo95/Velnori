"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { AuthError } from "next-auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { ZodError } from "zod";

import { signIn, signOut } from "@/auth";
import {
  consumePasswordResetToken,
  createPasswordResetToken,
  getPasswordResetRedirectPath,
  sendPasswordResetEmail
} from "@/lib/auth/password-reset";
import { buildAuthFieldErrors, type AuthActionState } from "@/lib/auth/auth-errors";
import {
  buildUserLookup,
  normalizeEmail,
  normalizeLoginIdentifier,
  publicRegistrationEnabled
} from "@/lib/auth/public-auth";
import {
  loginCredentialsSchema,
  passwordResetConfirmSchema,
  passwordResetRequestSchema,
  registerSchema
} from "@/lib/auth/schemas";
import { isDatabaseReady } from "@/lib/database";
import { MailConfigurationError, MailDeliveryError } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientAddressFromHeaders } from "@/lib/security/rate-limit";

function buildSafeValues(entries: Array<[string, string]>) {
  return Object.fromEntries(entries.filter(([, value]) => value.trim()));
}

function buildAuthFailure(message: string, values?: Record<string, string>): AuthActionState {
  return {
    status: "error",
    message,
    values
  };
}

async function isRateLimited(bucket: string, identifier: string, limit: number, windowMs: number) {
  const headerStore = await headers();
  const clientAddress = getClientAddressFromHeaders(headerStore);

  return checkRateLimit({
    bucket,
    key: `${clientAddress}:${identifier}`,
    limit,
    windowMs
  });
}

export async function loginWithCredentialsAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const values = buildSafeValues([
    ["emailOrUsername", String(formData.get("emailOrUsername") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildAuthFailure(
      "La autenticacion no esta disponible mientras la base de datos no responda.",
      values
    );
  }

  try {
    const parsed = loginCredentialsSchema.parse({
      emailOrUsername: formData.get("emailOrUsername"),
      password: formData.get("password")
    });

    const rateLimit = await isRateLimited(
      "auth-login",
      normalizeLoginIdentifier(parsed.emailOrUsername),
      5,
      10 * 60 * 1000
    );

    if (!rateLimit.allowed) {
      return buildAuthFailure(
        `Demasiados intentos. Espera ${rateLimit.retryAfterSeconds} segundos antes de volver a intentarlo.`,
        values
      );
    }

    const existingUser = await prisma.user.findFirst({
      where: buildUserLookup(parsed.emailOrUsername),
      select: {
        passwordHash: true
      }
    });

    if (existingUser && !existingUser.passwordHash) {
      return buildAuthFailure("Credenciales incorrectas.", values);
    }

    await signIn("credentials", {
      emailOrUsername: parsed.emailOrUsername,
      password: parsed.password,
      redirectTo: "/portal"
    });
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof AuthError) {
      return buildAuthFailure(
        error.type === "CredentialsSignin" || error.type === "CallbackRouteError"
          ? "Credenciales incorrectas."
          : "Error de autenticacion. Intentalo de nuevo.",
        values
      );
    }

    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los campos obligatorios.",
        fieldErrors: buildAuthFieldErrors(error),
        values
      };
    }

    return buildAuthFailure("No se pudo iniciar sesion.", values);
  }

  return { status: "success" };
}

export async function registerUserAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const values = buildSafeValues([
    ["name", String(formData.get("name") ?? "")],
    ["username", String(formData.get("username") ?? "")],
    ["email", String(formData.get("email") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildAuthFailure(
      "La autenticacion no esta disponible mientras la base de datos no responda.",
      values
    );
  }

  if (!publicRegistrationEnabled) {
    return buildAuthFailure(
      "El registro publico no esta disponible. Si necesitas acceso, solicita una invitacion o entra con tu cuenta existente.",
      values
    );
  }

  try {
    const parsed = registerSchema.parse({
      name: formData.get("name"),
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword")
    });

    const rateLimit = await isRateLimited(
      "auth-register",
      normalizeEmail(parsed.email),
      3,
      15 * 60 * 1000
    );

    if (!rateLimit.allowed) {
      return buildAuthFailure(
        `Demasiados intentos de registro. Espera ${rateLimit.retryAfterSeconds} segundos antes de volver a intentarlo.`,
        values
      );
    }

    const [existingEmailUser, existingUsernameUser] = await Promise.all([
      prisma.user.findUnique({ where: { email: parsed.email }, select: { id: true } }),
      parsed.username
        ? prisma.user.findUnique({ where: { username: parsed.username }, select: { id: true } })
        : Promise.resolve(null)
    ]);

    if (existingEmailUser) {
      return {
        status: "error",
        message: "No se pudo completar el registro con esos datos.",
        fieldErrors: { email: ["No se pudo completar el registro con esos datos."] },
        values
      };
    }

    if (existingUsernameUser) {
      return {
        status: "error",
        message: "No se pudo completar el registro con esos datos.",
        fieldErrors: { username: ["No se pudo completar el registro con esos datos."] },
        values
      };
    }

    await prisma.user.create({
      data: {
        name: parsed.name,
        username: parsed.username,
        email: parsed.email,
        role: "CLIENT",
        passwordHash: await bcrypt.hash(parsed.password, 12),
        passwordUpdatedAt: new Date()
      }
    });

    await signIn("credentials", {
      emailOrUsername: parsed.email,
      password: parsed.password,
      redirectTo: "/portal"
    });
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof AuthError) {
      return buildAuthFailure(
        "La cuenta se creo, pero no se pudo iniciar sesion automaticamente. Entra con tus credenciales.",
        values
      );
    }

    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los datos del registro.",
        fieldErrors: buildAuthFieldErrors(error),
        values
      };
    }

    return buildAuthFailure("No se pudo completar el registro.", values);
  }

  return { status: "success" };
}

export async function logoutUserAction() {
  await signOut({
    redirectTo: "/login"
  });
}

export async function requestPasswordResetAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const values = buildSafeValues([["email", String(formData.get("email") ?? "")]]);

  if (!(await isDatabaseReady())) {
    return buildAuthFailure("No se pudo procesar la solicitud ahora mismo.", values);
  }

  try {
    const parsed = passwordResetRequestSchema.parse({
      email: formData.get("email")
    });

    const rateLimit = await isRateLimited(
      "auth-reset-request",
      normalizeEmail(parsed.email),
      3,
      15 * 60 * 1000
    );

    if (!rateLimit.allowed) {
      return buildAuthFailure(
        `Demasiadas solicitudes. Espera ${rateLimit.retryAfterSeconds} segundos antes de volver a intentarlo.`,
        values
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email: parsed.email
      },
      select: {
        email: true,
        passwordHash: true
      }
    });

    if (user?.passwordHash) {
      try {
        const reset = await createPasswordResetToken(user.email);

        await sendPasswordResetEmail({
          to: user.email,
          resetUrl: reset.resetUrl
        });
      } catch (error) {
        if (!(error instanceof MailConfigurationError || error instanceof MailDeliveryError)) {
          throw error;
        }
      }
    }

    return {
      status: "success",
      message:
        "Si existe una cuenta compatible con ese email, te hemos enviado un enlace para restablecer la contrasena."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa el email indicado.",
        fieldErrors: buildAuthFieldErrors(error),
        values
      };
    }

    return buildAuthFailure("No se pudo procesar la solicitud ahora mismo.", values);
  }
}

export async function resetPasswordWithTokenAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  if (!(await isDatabaseReady())) {
    return buildAuthFailure("No se pudo restablecer la contrasena ahora mismo.");
  }

  try {
    const parsed = passwordResetConfirmSchema.parse({
      token: formData.get("token"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword")
    });

    const rateLimit = await isRateLimited(
      "auth-reset-confirm",
      parsed.token,
      5,
      15 * 60 * 1000
    );

    if (!rateLimit.allowed) {
      return buildAuthFailure(
        `Demasiados intentos. Espera ${rateLimit.retryAfterSeconds} segundos antes de volver a intentarlo.`
      );
    }

    const result = await consumePasswordResetToken(parsed.token, parsed.password);

    if (result.status === "expired") {
      return buildAuthFailure("El enlace de recuperacion ha caducado. Solicita uno nuevo.");
    }

    if (result.status === "invalid") {
      return buildAuthFailure("El enlace de recuperacion no es valido.");
    }

    await signIn("credentials", {
      emailOrUsername: result.user.email,
      password: parsed.password,
      redirectTo: getPasswordResetRedirectPath(result.user.role)
    });
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof AuthError) {
      return buildAuthFailure(
        "La contrasena se actualizo, pero no hemos podido iniciar sesion automaticamente. Entra desde /login."
      );
    }

    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los campos de recuperacion.",
        fieldErrors: buildAuthFieldErrors(error)
      };
    }

    return buildAuthFailure("No se pudo restablecer la contrasena.");
  }

  return {
    status: "success",
    message: "Contrasena actualizada."
  };
}
