import Link from "next/link";

import { ActivateInviteForm } from "@/components/auth/activate-invite-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { activatePortalInviteAction } from "@/lib/actions/portal";
import { getInviteStateByToken } from "@/lib/portal/invites";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

type SearchParams = Promise<{
  token?: string | string[];
}>;

export const dynamic = "force-dynamic";

export const metadata = buildNoIndexMetadata({
  title: "Activar acceso cliente",
  description:
    "Define tu contrasena y activa el acceso privado al portal del cliente.",
  path: "/activar-cuenta"
});

export default async function ActivateAccountPage({
  searchParams
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const rawToken = Array.isArray(params.token) ? params.token[0] : params.token;
  const inviteState = await getInviteStateByToken(rawToken);

  const content =
    inviteState.status === "pending" && rawToken && inviteState.invite ? (
      <ActivateInviteForm
        action={activatePortalInviteAction}
        email={inviteState.invite.email}
        token={rawToken}
      />
    ) : (
      <div className="space-y-4">
        <div className="rounded-[22px] border border-black/10 bg-white/70 px-4 py-4 text-sm leading-7 text-black/62">
          {inviteState.status === "accepted"
            ? "Este acceso ya estaba activado. Puedes entrar directamente al portal."
            : inviteState.status === "expired"
              ? "El enlace de activacion ha caducado. Pide que te enviemos uno nuevo."
              : "El enlace de activacion no es valido."}
        </div>
        <Link className="inline-flex min-h-12 items-center rounded-full bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-5 text-sm font-medium text-white" href="/login">
          Ir al login
        </Link>
      </div>
    );

  return (
    <AuthShell
      description="Activa tu acceso privado para revisar proyecto, facturacion, archivos y avances."
      footer={
        <p>
          Si necesitas ayuda, escribe a{" "}
          <a className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="mailto:hello@velnoriweb.com">
            hello@velnoriweb.com
          </a>
        </p>
      }
      title="Activacion segura"
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">Portal cliente</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        Activa tu cuenta
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">
        Define una contrasena segura y entra directamente al portal en cuanto completes este paso.
      </p>

      <div className="mt-8">{content}</div>
    </AuthShell>
  );
}
