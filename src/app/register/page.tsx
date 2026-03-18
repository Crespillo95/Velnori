import Link from "next/link";
import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { registerUserAction } from "@/lib/actions/auth";
import { publicRegistrationEnabled } from "@/lib/auth/public-auth";
import { redirectAuthenticatedUser } from "@/lib/auth/user-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Registro",
  robots: {
    index: false,
    follow: false
  }
};

export default async function RegisterPage({
  searchParams: _searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await redirectAuthenticatedUser();

  if (!publicRegistrationEnabled) {
    return (
      <AuthShell
        description="El acceso al area privada se habilita por invitacion o despues de contratar."
        footer={
          <p>
            Volver al inicio:{" "}
            <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/">
              www.velnoriweb.com
            </Link>
          </p>
        }
        title="Registro desactivado"
      >
        <p className="text-xs uppercase tracking-[0.28em] text-black/45">Registro</p>
        <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
          Acceso solo por invitacion
        </h2>
        <p className="mt-4 text-sm leading-7 text-black/62">
          El alta publica esta desactivada. Usa el enlace de activacion recibido por email o entra
          con una cuenta ya creada.
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      description="Crea tu cuenta de acceso con email o nombre de usuario y entra al area privada con una sesion persistente."
      footer={
        <p>
          Volver al inicio:{" "}
          <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/">
            www.velnoriweb.com
          </Link>
        </p>
      }
      title="Registro seguro"
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">Registro</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        Crea tu cuenta
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">
        Registra tu acceso con nombre, email, usuario opcional y contrasena segura. Si ya tienes cuenta, entra directamente.
      </p>

      <div className="mt-8">
        <RegisterForm action={registerUserAction} />
      </div>
    </AuthShell>
  );
}
