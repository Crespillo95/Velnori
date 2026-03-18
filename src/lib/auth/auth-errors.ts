import { ZodError } from "zod";

export type AuthActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, string>;
};

export const idleAuthActionState: AuthActionState = {
  status: "idle"
};

export function buildAuthFieldErrors(error: ZodError) {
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

export function getAuthPageErrorMessage(error?: string) {
  switch (error) {
    case "AccessDenied":
    case "CallbackRouteError":
    case "CredentialsSignin":
      return "Error de autenticacion. Intentalo otra vez.";
    default:
      return undefined;
  }
}
