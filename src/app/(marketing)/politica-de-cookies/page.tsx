import Link from "next/link";

import { CookieConsentStatusBadge } from "@/components/legal/cookie-consent";
import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import {
  cookieConsentStorage,
  legalEntityDetails,
  legalRoutes
} from "@/lib/legal/config";

export const metadata = buildPageMetadata({
  title: "Política de cookies",
  description:
    "Información clara sobre cookies técnicas, preferencias, analítica y marketing, así como sobre el sistema de consentimiento implantado en VELNORI-WEB.",
  path: legalRoutes.cookies
});

const cookieRows = [
  {
    name: cookieConsentStorage.cookieName,
    provider: "Propia",
    purpose:
      "Guardar la decisión del usuario sobre aceptación, rechazo o configuración de categorías de cookies.",
    duration: "180 días",
    category: "Técnica / necesaria"
  },
  {
    name: "authjs.session-token",
    provider: "Propia",
    purpose:
      "Mantener la sesión autenticada de usuarios privados y del panel administrativo cuando un usuario autorizado inicia sesión.",
    duration: "Hasta 7 días",
    category: "Técnica / necesaria"
  }
] as const;

export default function CookiesPage() {
  return (
    <LegalPageShell
      description="Información sobre qué cookies usa esta web, cuáles son necesarias, cómo se obtiene el consentimiento y cómo puedes modificarlo."
      reviewItems={legalEntityDetails}
      summaryPoints={[
        "Banner con aceptar, rechazar y configurar",
        "Bloqueo previo de categorías no necesarias",
        "Cambio posterior desde footer y política"
      ]}
      summaryTitle="Política alineada con un sistema de consentimiento por categorías, sin dark patterns."
      title="Política de cookies"
    >
      <div className="legal-note">
        <p>
          <strong>Última actualización:</strong> 16 de marzo de 2026.
        </p>
        <p>
          En la revisión de código realizada para esta implementación no se han detectado scripts
          activos de Google Analytics, Google Tag Manager, Meta Pixel, Hotjar o Microsoft Clarity
          en la capa pública. Si se incorporan más adelante, deberán documentarse aquí y quedar
          condicionados a consentimiento expreso.
        </p>
        <CookieConsentStatusBadge className="mt-4" />
      </div>

      <section>
        <h2>1. Qué son las cookies</h2>
        <p>
          Las cookies son pequeños archivos o tecnologías equivalentes que un sitio web puede
          almacenar o consultar en el dispositivo del usuario para recordar información sobre la
          navegación, el funcionamiento técnico del sitio o determinadas preferencias.
        </p>
      </section>

      <section>
        <h2>2. Qué tipos de cookies puede utilizar esta web</h2>
        <ul>
          <li>
            <strong>Técnicas o necesarias:</strong> imprescindibles para seguridad, autenticación,
            navegación y conservación de la elección de consentimiento.
          </li>
          <li>
            <strong>Preferencias:</strong> recuerdan ajustes no esenciales del usuario.
          </li>
          <li>
            <strong>Analíticas:</strong> permiten medir uso, rendimiento o comportamiento agregado
            del sitio.
          </li>
          <li>
            <strong>Publicidad o marketing:</strong> sirven para campañas, remarketing o medición
            publicitaria con terceros.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Base jurídica para el uso de cookies</h2>
        <p>
          La base jurídica para las cookies técnicas necesarias es el interés legítimo en permitir
          el funcionamiento básico y seguro del sitio. Para cualquier cookie no necesaria, la base
          jurídica es el <strong>consentimiento expreso del usuario</strong>.
        </p>
        <p>
          Por ello, las categorías de preferencias, analítica o marketing permanecen desactivadas
          mientras no exista una acción afirmativa válida de aceptación o configuración.
        </p>
      </section>

      <section>
        <h2>4. Cómo funciona el consentimiento en esta web</h2>
        <p>La implementación actual sigue estas reglas:</p>
        <ul>
          <li>al entrar por primera vez se muestra un banner con aceptar, rechazar y configurar;</li>
          <li>rechazar es tan accesible como aceptar;</li>
          <li>las cookies no necesarias no deben cargarse antes del consentimiento;</li>
          <li>
            el usuario puede abrir un panel de preferencias por categorías y guardar su elección;
          </li>
          <li>
            la preferencia puede revisarse en cualquier momento desde el footer o desde esta
            política.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Tabla editable de cookies</h2>
        <p>
          La siguiente tabla recoge las cookies propias detectadas en la implementación y deja
          preparado el espacio para documentar futuras cookies de terceros si llegan a activarse.
        </p>
        <table className="legal-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Proveedor</th>
              <th>Finalidad</th>
              <th>Duración</th>
              <th>Tipo / categoría</th>
            </tr>
          </thead>
          <tbody>
            {cookieRows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.provider}</td>
                <td>{row.purpose}</td>
                <td>{row.duration}</td>
                <td>{row.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>6. Cómo modificar o retirar el consentimiento</h2>
        <p>
          Puedes cambiar tu decisión en cualquier momento desde el enlace permanente de{" "}
          <strong>“Cambiar configuración de cookies”</strong> disponible en el footer. También
          puedes revisar la categoría correspondiente antes de aceptar nuevas herramientas que se
          incorporen al sitio.
        </p>
        <p>
          Además, los navegadores permiten bloquear o eliminar cookies ya guardadas. Ten en cuenta
          que desactivar cookies técnicas necesarias puede afectar al funcionamiento correcto de
          determinadas partes del sitio o del panel administrativo.
        </p>
      </section>

      <section>
        <h2>7. Aclaración importante sobre cookies no necesarias</h2>
        <p>
          Mientras no exista consentimiento expreso, esta web no debe activar cookies analíticas,
          de preferencias no esenciales o de marketing. Si en el futuro se añaden servicios de
          terceros, deberán integrarse bajo la misma capa de consentimiento y quedar documentados
          en esta política.
        </p>
      </section>

      <section>
        <h2>8. Más información</h2>
        <p>
          Para más información sobre el tratamiento de datos personales asociado al uso del sitio,
          puedes consultar la <Link href={legalRoutes.privacy}>Política de Privacidad</Link>.
        </p>
      </section>
    </LegalPageShell>
  );
}
