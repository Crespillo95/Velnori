import { ActivateInviteForm } from "@/components/auth/activate-invite-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { activatePortalInviteAction } from "@/lib/actions/portal";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";
import { getRequestLocale } from "@/lib/i18n/request";
import { getInviteStateByToken } from "@/lib/portal/invites";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

type SearchParams = Promise<{
  token?: string | string[];
}>;

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildNoIndexMetadata({
    title: {
      es: "Activar acceso cliente",
      en: "Activate client access"
    },
    description: {
      es: "Define tu contrasena y activa el acceso privado al portal del cliente.",
      en: "Set your password and activate private access to the client portal."
    },
    path: "/activar-cuenta"
  });
}

export default async function ActivateAccountPage({
  searchParams
}: {
  searchParams: SearchParams;
}) {
  const locale = await getRequestLocale();
  const copy = getAuthUiCopy(locale);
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
            ? copy.activateAccount.activated
            : inviteState.status === "expired"
              ? copy.activateAccount.expired
              : copy.activateAccount.invalid}
        </div>
        <LocalizedLink
          className="inline-flex min-h-12 items-center rounded-full bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-5 text-sm font-medium text-white"
          href="/login"
        >
          {copy.register.signInLabel}
        </LocalizedLink>
      </div>
    );

  return (
    <AuthShell
      description={copy.activateAccount.description}
      footer={
        <p>
          {copy.activateAccount.emailHelp}{" "}
          <a className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="mailto:hello@velnoriweb.com">
            {copy.activateAccount.footerEmailLabel}
          </a>
        </p>
      }
      locale={locale}
      title={copy.activateAccount.shellTitle}
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">{copy.activateAccount.sectionEyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        {copy.activateAccount.heading}
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">{copy.activateAccount.body}</p>

      <div className="mt-8">{content}</div>
    </AuthShell>
  );
}
