import { AuthShell } from "@/components/auth/auth-shell";
import { PasswordResetRequestForm } from "@/components/auth/password-reset-request-form";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { requestPasswordResetAction } from "@/lib/actions/auth";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";
import { redirectAuthenticatedUser } from "@/lib/auth/user-session";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildNoIndexMetadata({
    title: {
      es: "Recuperar contrasena",
      en: "Recover password"
    },
    description: {
      es: "Solicita un enlace seguro para restablecer tu contrasena, tanto si accedes como cliente como si entras al panel admin.",
      en: "Request a secure link to reset your password, whether you sign in as a client or into the admin area."
    },
    path: "/recuperar-contrasena"
  });
}

export default async function ForgotPasswordPage() {
  await redirectAuthenticatedUser();
  const locale = await getRequestLocale();
  const copy = getAuthUiCopy(locale);

  return (
    <AuthShell
      description={copy.forgotPassword.description}
      footer={
        <p>
          {copy.forgotPassword.footerLabel}{" "}
          <LocalizedLink className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/login">
            {copy.forgotPassword.footerLinkLabel}
          </LocalizedLink>
        </p>
      }
      locale={locale}
      title={copy.forgotPassword.shellTitle}
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">{copy.forgotPassword.sectionEyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        {copy.forgotPassword.heading}
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">{copy.forgotPassword.body}</p>

      <div className="mt-8">
        <PasswordResetRequestForm action={requestPasswordResetAction} />
      </div>
    </AuthShell>
  );
}
