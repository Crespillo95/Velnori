import { CookieConsentStatusBadge } from "@/components/legal/cookie-consent";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import {
  cookieConsentStorage,
  getLegalEntityDetails,
  legalRoutes
} from "@/lib/legal/config";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Política de cookies",
      en: "Cookie policy"
    },
    description: {
      es: "Información clara sobre cookies técnicas, preferencias, analítica y marketing, así como sobre el sistema de consentimiento implantado en VELNORI-WEB.",
      en: "Clear information about technical, preference, analytics, and marketing cookies, and about the consent system implemented on VELNORI-WEB."
    },
    path: legalRoutes.cookies
  });
}

export default async function CookiesPage() {
  const locale = await getRequestLocale();
  const reviewItems = getLegalEntityDetails(locale);
  const cookieRows =
    locale === "en"
      ? [
          {
            name: cookieConsentStorage.cookieName,
            provider: "First party",
            purpose:
              "Store the user’s decision about accepting, rejecting, or configuring cookie categories.",
            duration: "180 days",
            category: "Technical / necessary"
          },
          {
            name: "authjs.session-token",
            provider: "First party",
            purpose:
              "Keep private users and administrative panel users authenticated when an authorised user signs in.",
            duration: "Up to 7 days",
            category: "Technical / necessary"
          }
        ]
      : [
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

  return (
    <LegalPageShell
      description={
        locale === "en"
          ? "Information about which cookies this site uses, which are necessary, how consent is obtained, and how you can change it."
          : "Información sobre qué cookies usa esta web, cuáles son necesarias, cómo se obtiene el consentimiento y cómo puedes modificarlo."
      }
      reviewItems={reviewItems}
      summaryPoints={
        locale === "en"
          ? [
              "Banner with accept, reject, and configure",
              "Prior blocking of non-essential categories",
              "Later review from the footer and this policy"
            ]
          : [
              "Banner con aceptar, rechazar y configurar",
              "Bloqueo previo de categorías no necesarias",
              "Cambio posterior desde footer y política"
            ]
      }
      summaryTitle={
        locale === "en"
          ? "Policy aligned with a category-based consent system, without dark patterns."
          : "Política alineada con un sistema de consentimiento por categorías, sin dark patterns."
      }
      title={locale === "en" ? "Cookie policy" : "Política de cookies"}
    >
      {locale === "en" ? (
        <>
          <div className="legal-note">
            <p>
              <strong>Last updated:</strong> March 16, 2026.
            </p>
            <p>
              In the code review carried out for this implementation, no active Google Analytics,
              Google Tag Manager, Meta Pixel, Hotjar, or Microsoft Clarity scripts were detected on
              the public layer. If they are added later, they must be documented here and made
              conditional on explicit consent.
            </p>
            <CookieConsentStatusBadge className="mt-4" />
          </div>

          <section>
            <h2>1. What cookies are</h2>
            <p>
              Cookies are small files or equivalent technologies that a website may store on or read
              from a user&apos;s device to remember information about browsing, the technical
              operation of the site, or certain preferences.
            </p>
          </section>

          <section>
            <h2>2. What types of cookies this website may use</h2>
            <ul>
              <li>
                <strong>Technical or necessary:</strong> essential for security, authentication,
                navigation, and storing the consent choice.
              </li>
              <li>
                <strong>Preferences:</strong> remember non-essential user settings.
              </li>
              <li>
                <strong>Analytics:</strong> allow measurement of usage, performance, or aggregated
                behaviour of the site.
              </li>
              <li>
                <strong>Advertising or marketing:</strong> used for campaigns, remarketing, or
                advertising measurement with third parties.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Legal basis for the use of cookies</h2>
            <p>
              The legal basis for necessary technical cookies is the legitimate interest in allowing
              the basic and secure operation of the site. For any non-essential cookie, the legal
              basis is the <strong>user&apos;s explicit consent</strong>.
            </p>
            <p>
              Therefore, preference, analytics, and marketing categories remain disabled until a
              valid affirmative action of acceptance or configuration takes place.
            </p>
          </section>

          <section>
            <h2>4. How consent works on this website</h2>
            <p>The current implementation follows these rules:</p>
            <ul>
              <li>on first visit, a banner is shown with accept, reject, and configure options;</li>
              <li>rejecting is as accessible as accepting;</li>
              <li>non-essential cookies must not load before consent;</li>
              <li>the user can open a category-based preference panel and save their choice;</li>
              <li>the preference can be reviewed later from the footer or this policy.</li>
            </ul>
          </section>

          <section>
            <h2>5. Editable cookie table</h2>
            <p>
              The following table lists the first-party cookies detected in the implementation and
              keeps space ready to document future third-party cookies if they are ever activated.
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Provider</th>
                  <th>Purpose</th>
                  <th>Duration</th>
                  <th>Type / category</th>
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
            <h2>6. How to modify or withdraw consent</h2>
            <p>
              You can change your decision at any time through the permanent{" "}
              <strong>&ldquo;Change cookie settings&rdquo;</strong> link available in the footer. You
              can also review the relevant category before accepting new tools that may later be
              incorporated into the site.
            </p>
            <p>
              In addition, browsers allow already stored cookies to be blocked or deleted. Please
              note that disabling necessary technical cookies may affect the correct functioning of
              certain parts of the site or the administrative panel.
            </p>
          </section>

          <section>
            <h2>7. Important clarification regarding non-essential cookies</h2>
            <p>
              Until explicit consent exists, this site must not activate analytics cookies,
              non-essential preference cookies, or marketing cookies. If third-party services are
              added in the future, they must be integrated under the same consent layer and documented
              in this policy.
            </p>
          </section>

          <section>
            <h2>8. More information</h2>
            <p>
              For more information about the processing of personal data linked to the use of the
              site, please consult the{" "}
              <LocalizedLink href={legalRoutes.privacy}>Privacy Policy</LocalizedLink>.
            </p>
          </section>
        </>
      ) : (
        <>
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
              puedes consultar la <LocalizedLink href={legalRoutes.privacy}>Política de Privacidad</LocalizedLink>.
            </p>
          </section>
        </>
      )}
    </LegalPageShell>
  );
}
