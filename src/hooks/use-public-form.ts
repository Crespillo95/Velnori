"use client";

import type { FormEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ZodType } from "zod";

import type { ActionState } from "@/lib/actions/shared";

type FieldErrors<TFieldName extends string> = Partial<Record<TFieldName, string[]>>;
type PersistedSuccess = {
  message: string;
  timestamp: string;
};

function normalizeFieldErrors<TFieldName extends string>(
  errors?: Record<string, string[]>
): FieldErrors<TFieldName> {
  if (!errors) {
    return {};
  }

  return errors as FieldErrors<TFieldName>;
}

function getFocusableElement(form: HTMLFormElement | null, name: string) {
  if (!form) {
    return null;
  }

  const match = form.elements.namedItem(name);

  if (!match) {
    return null;
  }

  if (match instanceof RadioNodeList) {
    return match[0] instanceof HTMLElement ? match[0] : null;
  }

  return match instanceof HTMLElement ? match : null;
}

export function usePublicForm<TFieldName extends string>({
  state,
  schema,
  fieldOrder,
  resetOnSuccess = true,
  successPersistenceKey,
  invalidFormMessage = "Revisa los campos marcados antes de volver a enviar."
}: {
  state: ActionState;
  schema: ZodType;
  fieldOrder: TFieldName[];
  resetOnSuccess?: boolean;
  successPersistenceKey?: string;
  invalidFormMessage?: string;
}) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);
  const [clientErrors, setClientErrors] = useState<FieldErrors<TFieldName>>({});
  const [clientMessage, setClientMessage] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [persistedSuccess, setPersistedSuccess] = useState<PersistedSuccess | null>(null);
  const [dismissedServerErrors, setDismissedServerErrors] = useState<
    Partial<Record<TFieldName, true>>
  >({});
  const serverErrors = useMemo(
    () => normalizeFieldErrors<TFieldName>(state.fieldErrors),
    [state.fieldErrors]
  );

  function focusFirstError(errors: FieldErrors<TFieldName>) {
    const firstField = fieldOrder.find((field) => errors[field]?.length);

    if (firstField) {
      getFocusableElement(formRef.current, firstField)?.focus();
      return;
    }

    statusRef.current?.focus();
  }

  function clearFieldError(fieldName: TFieldName) {
    if (persistedSuccess && successPersistenceKey) {
      window.sessionStorage.removeItem(successPersistenceKey);
      setPersistedSuccess(null);
    }

    setClientMessage(undefined);
    setDismissedServerErrors((current) => ({ ...current, [fieldName]: true }));
    setClientErrors((current) => {
      if (!current[fieldName]?.length) {
        return current;
      }

      const next = { ...current };
      delete next[fieldName];
      return next;
    });
  }

  function getFieldError(fieldName: TFieldName) {
    return (
      clientErrors[fieldName]?.[0] ??
      (dismissedServerErrors[fieldName] ? undefined : serverErrors[fieldName]?.[0])
    );
  }

  function validateForm(form: HTMLFormElement) {
    const formData = new FormData(form);
    const values = Object.fromEntries(
      fieldOrder.map((field) => [field, formData.get(field)])
    );
    const result = schema.safeParse(values);

    if (result.success) {
      setClientErrors({});
      setClientMessage(undefined);
      setDismissedServerErrors({});
      return true;
    }

    const nextErrors = result.error.flatten().fieldErrors as FieldErrors<TFieldName>;
    setClientErrors(nextErrors);
    setClientMessage(invalidFormMessage);
    setDismissedServerErrors({});
    setIsSubmitting(false);

    requestAnimationFrame(() => {
      focusFirstError(nextErrors);
    });

    return false;
  }

  useEffect(() => {
    setDismissedServerErrors({});
  }, [state.fieldErrors]);

  useEffect(() => {
    if (!successPersistenceKey) {
      setPersistedSuccess(null);
      return;
    }

    try {
      const rawValue = window.sessionStorage.getItem(successPersistenceKey);

      if (!rawValue) {
        setPersistedSuccess(null);
        return;
      }

      const parsedValue = JSON.parse(rawValue) as PersistedSuccess;

      if (
        typeof parsedValue.message !== "string" ||
        typeof parsedValue.timestamp !== "string"
      ) {
        window.sessionStorage.removeItem(successPersistenceKey);
        setPersistedSuccess(null);
        return;
      }

      setPersistedSuccess(parsedValue);
    } catch {
      window.sessionStorage.removeItem(successPersistenceKey);
      setPersistedSuccess(null);
    }
  }, [successPersistenceKey]);

  useEffect(() => {
    if (state.status === "success") {
      setIsSubmitting(false);
      setClientErrors({});
      setClientMessage(undefined);

      if (resetOnSuccess) {
        formRef.current?.reset();
      }

      if (successPersistenceKey) {
        const nextSuccess = {
          message: state.message ?? "Solicitud registrada.",
          timestamp: new Date().toISOString()
        };

        window.sessionStorage.setItem(successPersistenceKey, JSON.stringify(nextSuccess));
        setPersistedSuccess(nextSuccess);
      }

      requestAnimationFrame(() => {
        statusRef.current?.focus();
      });
      return;
    }

    if (state.status === "error") {
      setIsSubmitting(false);
      if (Object.keys(serverErrors).length > 0) {
        requestAnimationFrame(() => {
          focusFirstError(serverErrors);
        });
      } else {
        requestAnimationFrame(() => {
          statusRef.current?.focus();
        });
      }
    }
  }, [
    invalidFormMessage,
    resetOnSuccess,
    serverErrors,
    state.message,
    state.status,
    successPersistenceKey
  ]);

  const displayState: ActionState =
    state.status !== "idle"
      ? state
      : persistedSuccess
        ? {
            status: "success",
            message: persistedSuccess.message
          }
        : state;

  const displayMessage = state.message ?? persistedSuccess?.message ?? clientMessage;

  return {
    clearFieldError,
    displayMessage,
    displayState,
    formRef,
    getFieldError,
    handleSubmit: (event: FormEvent<HTMLFormElement>) => {
      if (persistedSuccess) {
        event.preventDefault();
        requestAnimationFrame(() => {
          statusRef.current?.focus();
        });
        return;
      }

      if (isSubmitting) {
        event.preventDefault();
        return;
      }

      if (!validateForm(event.currentTarget)) {
        event.preventDefault();
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(true);
    },
    isSubmissionLocked: Boolean(persistedSuccess),
    isSubmitting,
    releaseSubmissionLock: () => {
      if (successPersistenceKey) {
        window.sessionStorage.removeItem(successPersistenceKey);
      }

      setPersistedSuccess(null);
      setClientMessage(undefined);
      setClientErrors({});
      setDismissedServerErrors({});
      setIsSubmitting(false);
    },
    setClientMessage,
    statusRef
  };
}
