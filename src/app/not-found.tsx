import { Button } from "@/components/ui/button";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export async function generateMetadata() {
  return buildNoIndexMetadata({
    title: {
      es: "Pagina no encontrada",
      en: "Page not found"
    },
    description: {
      es: "La URL solicitada no esta disponible en la web publica actual de Velnori Web.",
      en: "The requested URL is not available on the current public Velnori Web website."
    },
    path: "/404",
    canonicalPath: false
  });
}

export default async function NotFound() {
  const locale = await getRequestLocale();
  const copy = getAuthUiCopy(locale);

  return (
    <main className="container-shell flex min-h-[70vh] flex-col items-start justify-center py-20">
      <span className="eyebrow">404</span>
      <h1 className="display-title mt-8 max-w-3xl">{copy.notFound.heading}</h1>
      <p className="body-large mt-6 max-w-xl">{copy.notFound.body}</p>
      <div className="mt-8">
        <Button href="/">{copy.notFound.primaryCta}</Button>
      </div>
    </main>
  );
}
