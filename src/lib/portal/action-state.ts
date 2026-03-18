import { ZodError } from "zod";

export type PortalActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, string>;
};

export const idlePortalActionState: PortalActionState = {
  status: "idle"
};

export function buildPortalFieldErrors(error: ZodError) {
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
