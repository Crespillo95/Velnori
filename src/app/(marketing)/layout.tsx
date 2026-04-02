import { CookieConsentProvider } from "@/components/legal/cookie-consent";
import { AssistantActivationPoint } from "@/features/ai-assistant/assistant-activation-point";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { getRequestLocale } from "@/lib/i18n/request";

export default async function MarketingLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();

  return (
    <CookieConsentProvider>
      <div className="site-shell">
        <a className="skip-link" href="#main-content">
          {locale === "en" ? "Skip to content" : "Saltar al contenido"}
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <AssistantActivationPoint />
      </div>
    </CookieConsentProvider>
  );
}
