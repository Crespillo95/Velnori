import { AuthShell } from "@/components/auth/auth-shell";
import { PasswordResetForm } from "@/components/auth/password-reset-form";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { resetPasswordWithTokenAction } from "@/lib/actions/auth";
import { getPasswordResetState } from "@/lib/auth/password-reset";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

type SearchParams = Promise<{
  token?: string | string[];
}>;

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildNoIndexMetadata({
    title: {
      es: "Restablecer contrasena",
      en: "Reset password"
    },
    description: {
      es: "Define una nueva contrasena para recuperar el acceso a tu cuenta.",
      en: "Create a new password to recover access to your account."
    },
    path: "/restablecer-contrasena"
  });
}

export default async function ResetPasswordPage({
  searchParams
}: {
  searchParams: SearchParams;
}) {
  const locale = await getRequestLocale();
  const copy = getAuthUiCopy(locale);
  const params = await searchParams;
  const rawToken = Array.isArray(params.token) ? params.token[0] : params.token;
  const state = await getPasswordResetState(rawToken);

  return (
    <AuthShell
      description={copy.resetPassword.body}
      footer={
        <p>
          {copy.resetPassword.footerLabel}{" "}
          <LocalizedLink className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/login">
            {copy.resetPassword.footerLinkLabel}
          </LocalizedLink>
        </p>
      }
      locale={locale}
      title={copy.resetPassword.shellTitle}
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">{copy.resetPassword.sectionEyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        {copy.resetPassword.heading}
      </h2>

      {state.status === "pending" && rawToken ? (
        <div className="mt-8">
          <PasswordResetForm action={resetPasswordWithTokenAction} token={rawToken} />
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.status === "expired" ? copy.resetPassword.expired : copy.resetPassword.invalid}
          </p>
          <LocalizedLink
            className="inline-flex min-h-12 items-center rounded-full bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-5 text-sm font-medium text-white"
            href="/recuperar-contrasena"
          >
            {copy.resetPassword.primaryCta}
          </LocalizedLink>
        </div>
      )}
    </AuthShell>
  );
}
