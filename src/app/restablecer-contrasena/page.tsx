import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { PasswordResetForm } from "@/components/auth/password-reset-form";
import { resetPasswordWithTokenAction } from "@/lib/actions/auth";
import { getPasswordResetState } from "@/lib/auth/password-reset";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

type SearchParams = Promise<{
  token?: string | string[];
}>;

export const dynamic = "force-dynamic";

export const metadata = buildNoIndexMetadata({
  title: "Restablecer contrasena",
  description: "Define una nueva contrasena para recuperar el acceso a tu cuenta.",
  path: "/restablecer-contrasena"
});

export default async function ResetPasswordPage({
  searchParams
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const rawToken = Array.isArray(params.token) ? params.token[0] : params.token;
  const state = await getPasswordResetState(rawToken);

  return (
    <AuthShell
      description="Define una nueva contrasena segura para volver a entrar en tu cuenta."
      footer={
        <p>
          Volver al login:{" "}
          <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/login">
            acceso privado
          </Link>
        </p>
      }
      title="Nueva contrasena"
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">Recuperacion</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        Restablece tu acceso
      </h2>

      {state.status === "pending" && rawToken ? (
        <div className="mt-8">
          <PasswordResetForm action={resetPasswordWithTokenAction} token={rawToken} />
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.status === "expired"
              ? "El enlace ha caducado. Solicita uno nuevo."
              : "El enlace de recuperacion no es valido."}
          </p>
          <Link
            className="inline-flex min-h-12 items-center rounded-full bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-5 text-sm font-medium text-white"
            href="/recuperar-contrasena"
          >
            Solicitar nuevo enlace
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
