"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState } from "react";

import { FieldError } from "@/components/auth/field-error";
import { useLocale } from "@/components/i18n/locale-provider";
import { Input } from "@/components/ui/input";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";

type PasswordFieldProps = {
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
  label: string;
  name: string;
};

export function PasswordField({
  autoComplete,
  defaultValue,
  error,
  label,
  name
}: PasswordFieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const { locale } = useLocale();
  const copy = getAuthUiCopy(locale);

  return (
    <label className="block">
      <span className="portal-copy mb-2 block text-sm font-medium">{label}</span>
      <div className="relative">
        <Input
          aria-invalid={Boolean(error)}
          autoComplete={autoComplete}
          className="pr-12"
          defaultValue={defaultValue}
          id={id}
          name={name}
          required
          type={visible ? "text" : "password"}
        />
        <button
          aria-controls={id}
          aria-label={visible ? copy.passwordField.hide : copy.passwordField.show}
          className="portal-muted absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center transition hover:text-[#10263b]"
          onClick={() => setVisible((current) => !current)}
          type="button"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <FieldError error={error} />
    </label>
  );
}
