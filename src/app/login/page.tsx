import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { getAuthPageErrorMessage } from "@/lib/auth/auth-errors";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";
import { publicRegistrationEnabled } from "@/lib/auth/public-auth";
import { redirectAuthenticatedUser } from "@/lib/auth/user-session";
import { loginWithCredentialsAction } from "@/lib/actions/auth";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

type LoginSearchParams = Promise<{
  error?: string | string[];
}>;

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildNoIndexMetadata({
    title: {
      es: "Acceso clientes",
      en: "Client access"
    },
    description: {
      es: "Accede al area privada para clientes y equipo con email o nombre de usuario.",
      en: "Access the private area for clients and team with email or username."
    },
    path: "/login"
  });
}

export default async function LoginPage({
  searchParams
}: {
  searchParams: LoginSearchParams;
}) {
  await redirectAuthenticatedUser();

  const locale = await getRequestLocale();
  const copy = getAuthUiCopy(locale);
  const params = await searchParams;
  const oauthError = Array.isArray(params.error) ? params.error[0] : params.error;

  return (
    <AuthShell
      description={copy.login.description}
      footer={
        <p>
          {copy.login.footerLabel}{" "}
          <LocalizedLink className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/">
            {copy.login.footerLinkLabel}
          </LocalizedLink>
        </p>
      }
      locale={locale}
      title={copy.login.shellTitle}
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">{copy.login.sectionEyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        {copy.login.heading}
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">{copy.login.body}</p>

      {getAuthPageErrorMessage(oauthError) ? (
        <p className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {getAuthPageErrorMessage(oauthError, locale)}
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
