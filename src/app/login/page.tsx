import Link from "next/link";
import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { getAuthPageErrorMessage } from "@/lib/auth/auth-errors";
import { publicRegistrationEnabled } from "@/lib/auth/public-auth";
import { redirectAuthenticatedUser } from "@/lib/auth/user-session";
import { loginWithCredentialsAction } from "@/lib/actions/auth";

type LoginSearchParams = Promise<{
  error?: string | string[];
}>;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login",
  robots: {
    index: false,
    follow: false
  }
};

export default async function LoginPage({
  searchParams
}: {
  searchParams: LoginSearchParams;
}) {
  await redirectAuthenticatedUser();

  const params = await searchParams;
  const oauthError = Array.isArray(params.error) ? params.error[0] : params.error;

  return (
    <AuthShell
      description="Accede a tu espacio privado. El acceso del cliente se crea automaticamente al contratar y despues solo necesitas activar tu cuenta una vez."
      footer={
        <p>
          Volver al inicio:{" "}
          <Link className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/">
            www.velnoriweb.com
          </Link>
        </p>
      }
      title="Acceso privado"
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">Login</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        Entra en tu cuenta
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">
        Tu sesion se conserva, las rutas privadas quedan protegidas y puedes entrar con email o nombre de usuario.
      </p>

      {getAuthPageErrorMessage(oauthError) ? (
        <p className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {getAuthPageErrorMessage(oauthError)}
        </p>
      ) : null}

      <div className="mt-8">
        <LoginForm
          action={loginWithCredentialsAction}
          showRegisterLink={publicRegistrationEnabled}
        />
      </div>
    </AuthShell>
  );
}
