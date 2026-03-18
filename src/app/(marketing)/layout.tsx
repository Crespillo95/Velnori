import { CookieConsentProvider } from "@/components/legal/cookie-consent";
import { AssistantActivationPoint } from "@/features/ai-assistant/assistant-activation-point";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function MarketingLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CookieConsentProvider>
      <div className="site-shell">
        <a className="skip-link" href="#contenido-principal">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido-principal" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <AssistantActivationPoint />
      </div>
    </CookieConsentProvider>
  );
}
