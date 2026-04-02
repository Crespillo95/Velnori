import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { registerUserAction } from "@/lib/actions/auth";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";
import { publicRegistrationEnabled } from "@/lib/auth/public-auth";
import { redirectAuthenticatedUser } from "@/lib/auth/user-session";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildNoIndexMetadata({
    title: {
      es: "Registro",
      en: "Register"
    },
    description: {
      es: "Crea una cuenta privada para acceder al area de cliente.",
      en: "Create a private account to access the client area."
    },
    path: "/register"
  });
}

export default async function RegisterPage({
  searchParams: _searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await redirectAuthenticatedUser();
  const locale = await getRequestLocale();
  const copy = getAuthUiCopy(locale);

  if (!publicRegistrationEnabled) {
    return (
      <AuthShell
        description={copy.register.disabledDescription}
        footer={
          <p>
            {copy.register.footerLabel}{" "}
            <LocalizedLink className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/">
              {copy.register.footerLinkLabel}
            </LocalizedLink>
          </p>
        }
        locale={locale}
        title={copy.register.disabledShellTitle}
      >
        <p className="text-xs uppercase tracking-[0.28em] text-black/45">{copy.register.sectionEyebrow}</p>
        <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
          {copy.register.disabledHeading}
        </h2>
        <p className="mt-4 text-sm leading-7 text-black/62">{copy.register.disabledBody}</p>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      description={copy.register.description}
      footer={
        <p>
          {copy.register.footerLabel}{" "}
          <LocalizedLink className="font-medium text-[#0f5f8e] transition hover:text-[#16a3bf]" href="/">
            {copy.register.footerLinkLabel}
          </LocalizedLink>
        </p>
      }
      locale={locale}
      title={copy.register.shellTitle}
    >
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">{copy.register.sectionEyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
        {copy.register.heading}
      </h2>
      <p className="mt-4 text-sm leading-7 text-black/62">{copy.register.body}</p>

      <div className="mt-8">
        <RegisterForm action={registerUserAction} />
      </div>
    </AuthShell>
  );
}
