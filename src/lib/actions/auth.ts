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
import { getAuthActionCopy } from "@/lib/auth/copy";
import {
  buildUserLookup,
  normalizeEmail,
  normalizeLoginIdentifier,
  publicRegistrationEnabled
} from "@/lib/auth/public-auth";
import {
  getLoginCredentialsSchema,
  getPasswordResetConfirmSchema,
  getPasswordResetRequestSchema,
  getRegisterSchema
} from "@/lib/auth/schemas";
import { isDatabaseReady } from "@/lib/database";
import { defaultLocale, normalizeLocale } from "@/lib/i18n/config";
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

function getActionLocale(formData: FormData) {
  return normalizeLocale(String(formData.get("locale") ?? "")) ?? defaultLocale;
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
  const locale = getActionLocale(formData);
  const copy = getAuthActionCopy(locale);
  const values = buildSafeValues([
    ["emailOrUsername", String(formData.get("emailOrUsername") ?? "")],
    ["locale", locale]
  ]);

  if (!(await isDatabaseReady())) {
    return buildAuthFailure(copy.authUnavailable, values);
  }

  try {
    const parsed = getLoginCredentialsSchema(locale).parse({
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
      return buildAuthFailure(copy.rateLimitLogin(rateLimit.retryAfterSeconds), values);
    }

    const existingUser = await prisma.user.findFirst({
      where: buildUserLookup(parsed.emailOrUsername),
      select: {
        passwordHash: true
      }
    });

    if (existingUser && !existingUser.passwordHash) {
      return buildAuthFailure(copy.badCredentials, values);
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
          ? copy.badCredentials
          : copy.unexpectedAuthError,
        values
      );
    }

    if (error instanceof ZodError) {
      return {
        status: "error",
        message: copy.invalidOrMissingFields,
        fieldErrors: buildAuthFieldErrors(error),
        values
      };
    }

    return buildAuthFailure(copy.loginFailed, values);
  }

  return { status: "success" };
}

export async function registerUserAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const locale = getActionLocale(formData);
  const copy = getAuthActionCopy(locale);
  const values = buildSafeValues([
    ["name", String(formData.get("name") ?? "")],
    ["username", String(formData.get("username") ?? "")],
    ["email", String(formData.get("email") ?? "")],
    ["locale", locale]
  ]);

  if (!(await isDatabaseReady())) {
    return buildAuthFailure(copy.authUnavailable, values);
  }

  if (!publicRegistrationEnabled) {
    return buildAuthFailure(copy.publicRegistrationDisabled, values);
  }

  try {
    const parsed = getRegisterSchema(locale).parse({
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
      return buildAuthFailure(copy.rateLimitRegister(rateLimit.retryAfterSeconds), values);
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
        message: copy.completeRegistrationWithDataFailed,
        fieldErrors: { email: [copy.completeRegistrationWithDataFailed] },
        values
      };
    }

    if (existingUsernameUser) {
      return {
        status: "error",
        message: copy.completeRegistrationWithDataFailed,
        fieldErrors: { username: [copy.completeRegistrationWithDataFailed] },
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
      return buildAuthFailure(copy.accountCreatedButLoginFailed, values);
    }

    if (error instanceof ZodError) {
      return {
        status: "error",
        message: copy.registrationInvalid,
        fieldErrors: buildAuthFieldErrors(error),
        values
      };
    }

    return buildAuthFailure(copy.completeRegistrationFailed, values);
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
  const locale = getActionLocale(formData);
  const copy = getAuthActionCopy(locale);
  const values = buildSafeValues([
    ["identifier", String(formData.get("identifier") ?? "")],
    ["locale", locale]
  ]);

  if (!(await isDatabaseReady())) {
    return buildAuthFailure(copy.passwordResetRequestFailed, values);
  }

  try {
    const parsed = getPasswordResetRequestSchema(locale).parse({
      identifier: formData.get("identifier")
    });

    const rateLimit = await isRateLimited(
      "auth-reset-request",
      normalizeLoginIdentifier(parsed.identifier),
      3,
      15 * 60 * 1000
    );

    if (!rateLimit.allowed) {
      return buildAuthFailure(copy.rateLimitReset(rateLimit.retryAfterSeconds), values);
    }

    const user = await prisma.user.findUnique({
      where: {
        email: parsed.identifier
      },
      select: {
        email: true,
        passwordHash: true
      }
    });

    const compatibleUser =
      user ??
      (await prisma.user.findFirst({
        where: buildUserLookup(parsed.identifier),
        select: {
          email: true,
          passwordHash: true
        }
      }));

    if (compatibleUser?.passwordHash) {
      let resetUrl: string | null = null;

      try {
        const reset = await createPasswordResetToken(compatibleUser.email);
        resetUrl = reset.resetUrl;

        await sendPasswordResetEmail({
          to: compatibleUser.email,
          resetUrl: reset.resetUrl
        });
      } catch (error) {
        if (!(error instanceof MailConfigurationError || error instanceof MailDeliveryError)) {
          throw error;
        }

        if (process.env.AUTH_TRUST_HOST === "true") {
          return {
            status: "success",
            message: copy.passwordResetRequestPreview,
            values: {
              ...values,
              ...(resetUrl ? { previewResetUrl: resetUrl } : {})
            }
          };
        }
      }
    }

    return {
      status: "success",
      message: copy.passwordResetRequestSuccess
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: copy.invalidResetIdentifier,
        fieldErrors: buildAuthFieldErrors(error),
        values
      };
    }

    return buildAuthFailure(copy.passwordResetRequestFailed, values);
  }
}

export async function resetPasswordWithTokenAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const locale = getActionLocale(formData);
  const copy = getAuthActionCopy(locale);
  if (!(await isDatabaseReady())) {
    return buildAuthFailure(copy.passwordResetRequestFailed);
  }

  try {
    const parsed = getPasswordResetConfirmSchema(locale).parse({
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
      return buildAuthFailure(copy.rateLimitLogin(rateLimit.retryAfterSeconds));
    }

    const result = await consumePasswordResetToken(parsed.token, parsed.password);

    if (result.status === "expired") {
      return buildAuthFailure(copy.resetLinkExpired);
    }

    if (result.status === "invalid") {
      return buildAuthFailure(copy.resetLinkInvalid);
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
      return buildAuthFailure(copy.signInAfterResetFailed);
    }

    if (error instanceof ZodError) {
      return {
        status: "error",
        message: copy.resetFieldsInvalid,
        fieldErrors: buildAuthFieldErrors(error)
      };
    }

    return buildAuthFailure(copy.passwordResetRequestFailed);
  }

  return {
    status: "success",
    message: copy.resetSuccess
  };
}
