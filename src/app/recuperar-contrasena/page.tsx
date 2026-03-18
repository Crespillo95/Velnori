import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { PasswordResetRequestForm } from "@/components/auth/password-reset-request-form";
import { requestPasswordResetAction } from "@/lib/actions/auth";
import { redirectAuthenticatedUser } from "@/lib/auth/user-session";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export const dynamic = "force-dynamic";

export const metadata = buildNoIndexMetadata({
  title: "Recuperar contrasena",
  description: "Solicita un enlace seguro para restablecer tu contrasena.",
  path: "/recuperar-contrasena"
});

export default async function ForgotPasswordPage() {
  await redirectAuthenticatedUser();

  return (
    <AuthShell
      description="Introduce tu email y, si la cuenta es compatible, te enviaremos un enlace temporal para recuperar el acceso."
      footer={
        <p>
          Volver al login:{" "}
          <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/login">
            acceso privado
          </Link>
        </p>
      }
      title="Recupera tu acceso"
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">Recuperacion</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        Restablece tu contrasena
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">
        El enlace caduca pronto y solo se puede usar una vez.
      </p>

      <div className="mt-8">
        <PasswordResetRequestForm action={requestPasswordResetAction} />
      </div>
    </AuthShell>
  );
}
