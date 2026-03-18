import { Button } from "@/components/ui/button";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export const metadata = buildNoIndexMetadata({
  title: "Página no encontrada",
  description: "La URL solicitada no está disponible en la web pública actual de Velnori-Web.",
  path: "/404",
  canonicalPath: false
});

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-[70vh] flex-col items-start justify-center py-20">
      <span className="eyebrow">404</span>
      <h1 className="display-title mt-8 max-w-3xl">La página que buscas no está disponible.</h1>
      <p className="body-large mt-6 max-w-xl">
        Puede que el contenido haya cambiado, esté aún en borrador o que la URL ya no exista.
      </p>
      <div className="mt-8">
        <Button href="/">Volver a la home</Button>
      </div>
    </main>
  );
}
