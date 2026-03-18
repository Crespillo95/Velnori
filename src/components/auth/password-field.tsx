"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState } from "react";

import { FieldError } from "@/components/auth/field-error";
import { Input } from "@/components/ui/input";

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

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-black/70">{label}</span>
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
          aria-label={visible ? "Ocultar contrasena" : "Mostrar contrasena"}
          className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-black/45 transition hover:text-black"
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
