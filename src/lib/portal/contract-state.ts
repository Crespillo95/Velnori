import { ZodError } from "zod";

export type ContractActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, string>;
  nextUrl?: string;
  nextLabel?: string;
};

export const idleContractActionState: ContractActionState = {
  status: "idle"
};

export function buildContractFieldErrors(error: ZodError) {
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
