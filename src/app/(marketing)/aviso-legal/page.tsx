import { LocalizedLink } from "@/components/i18n/localized-link";
import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { getLegalEntityDetails, legalIdentity, legalRoutes } from "@/lib/legal/config";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Aviso legal",
      en: "Legal notice"
    },
    description: {
      es: "Información identificativa del titular del sitio, condiciones de uso, propiedad intelectual y régimen de responsabilidad de la web de VELNORI-WEB.",
      en: "Identifying information for the website owner, conditions of use, intellectual property, and liability regime for the VELNORI-WEB website."
    },
    path: legalRoutes.legalNotice
  });
}

export default async function LegalNoticePage() {
  const locale = await getRequestLocale();
  const reviewItems = getLegalEntityDetails(locale);

  return (
    <LegalPageShell
      description={
        locale === "en"
          ? "Identifying information for the site owner, rules of use, intellectual property, external links, and applicable law."
          : "Información identificativa del titular del sitio, reglas de uso, propiedad intelectual, enlaces externos y legislación aplicable."
      }
      reviewItems={reviewItems}
      summaryPoints={
        locale === "en"
          ? [
              "Identity of the owner and scope of the website",
              "Conditions of access, use, and liability",
              "Intellectual property, links, and jurisdiction"
            ]
          : [
              "Identificación del titular y alcance del sitio",
              "Condiciones de acceso, uso y responsabilidad",
              "Propiedad intelectual, enlaces y jurisdicción"
            ]
      }
      summaryTitle={
        locale === "en"
          ? "Baseline legal document for operating with clear legal identification and orderly conditions of use."
          : "Documento base para operar con identificación jurídica clara y condiciones de uso ordenadas."
      }
      title={locale === "en" ? "Legal notice" : "Aviso legal"}
    >
      {locale === "en" ? (
        <>
          <div className="legal-note">
            <p>
              <strong>Last updated:</strong> March 16, 2026.
            </p>
            <p>
              This legal notice governs access to, browsing of, and use of the website of{" "}
              {legalIdentity.tradeName}.
            </p>
          </div>

          <section>
            <h2>1. Website owner</h2>
            <p>
              This website is operated by <strong>{legalIdentity.entityName}</strong>, responsible
              for the commercial operation of the site and, where applicable, the owner of the
              intellectual and industrial property rights associated with the{" "}
              <strong>{legalIdentity.tradeName}</strong> brand.
            </p>
          </section>

          <section>
            <h2>2. Purpose of the website</h2>
            <p>
              The purpose of this website is to present digital and web development services,
              showcase solutions, demos, and informational content related to those services, and
              provide contact routes, proposal requests, and professional meeting bookings.
            </p>
            <p>
              The content of the site is informational and commercial in nature. Unless expressly
              stated otherwise, the published information does not constitute a binding offer and
              does not replace a closed contractual proposal.
            </p>
          </section>

          <section>
            <h2>3. Conditions of access and use</h2>
            <p>
              Accessing the website grants the status of user and implies acceptance of this legal
              notice from the moment browsing begins.
            </p>
            <ul>
              <li>Use the site lawfully, diligently, and in good faith.</li>
              <li>
                Do not carry out actions that may damage, overload, disable, or compromise the
                availability, security, or reputation of the site.
              </li>
              <li>
                Do not introduce malware, abusive automation, unauthorised scraping, or any conduct
                aimed at extracting, altering, or reusing content without permission.
              </li>
              <li>
                Provide truthful and up-to-date information when using forms or contact channels.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Intellectual and industrial property</h2>
            <p>
              The texts, designs, trademarks, trade names, code, visual structure, creative assets,
              photographs, graphics, demos, downloadable documents, and other elements of the site
              are protected by intellectual and industrial property regulations and belong to the
              owner or to third parties who have authorised their use.
            </p>
            <p>
              Their reproduction, distribution, public communication, transformation, extraction, or
              reuse, in whole or in part, is prohibited without the prior express authorisation of
              the owner, except where legally permitted.
            </p>
          </section>

          <section>
            <h2>5. Liability for content and availability</h2>
            <p>
              The owner aims to keep the information on the site clear, up to date, and useful, but
              does not guarantee the absolute absence of errors, omissions, or occasional service
              interruptions. Consequently:
            </p>
            <ul>
              <li>
                it is not guaranteed that all content will remain permanently updated or free of
                material inaccuracies;
              </li>
              <li>
                continuous and uninterrupted availability of the site is not guaranteed, especially
                during maintenance, technical incidents, or causes beyond the owner&apos;s control;
              </li>
              <li>
                the user is responsible for the use made of the published information and for the
                decisions taken on that basis.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. External links and third-party content</h2>
            <p>
              This site may include links to third-party websites, platforms, or services for
              informational, operational, or commercial reasons. The mere inclusion of such links
              does not imply control, approval, or ongoing recommendation of their content, policies,
              or terms of use.
            </p>
            <p>
              The owner is not responsible for the content, changes, availability, or practices of
              those third parties. Before providing data or contracting services on external sites,
              the user must review their legal and privacy policies.
            </p>
          </section>

          <section>
            <h2>7. Data protection and cookies</h2>
            <p>
              The processing of personal data resulting from the use of forms, commercial requests,
              or meetings is governed by the{" "}
              <LocalizedLink href={legalRoutes.privacy}>Privacy Policy</LocalizedLink>. The use of
              cookies and consent management is governed by the{" "}
              <LocalizedLink href={legalRoutes.cookies}>Cookie Policy</LocalizedLink>.
            </p>
          </section>

          <section>
            <h2>8. Applicable law and jurisdiction</h2>
            <p>
              This site is governed by Spanish law. Unless mandatory rules provide otherwise, any
              dispute arising from access to, browsing of, or use of the site shall be submitted to
              the courts and tribunals of <strong>{legalIdentity.jurisdiction}</strong>, with express
              waiver of any other jurisdiction that might otherwise apply.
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
              Este aviso legal regula el acceso, navegación y uso del sitio web de{" "}
              {legalIdentity.tradeName}.
            </p>
          </div>

          <section>
            <h2>1. Titular del sitio web</h2>
            <p>
              El presente sitio web es operado por <strong>{legalIdentity.entityName}</strong>,
              responsable de la explotación comercial del sitio y, en su caso, titular de los
              derechos de propiedad intelectual e industrial asociados a la marca{" "}
              <strong>{legalIdentity.tradeName}</strong>.
            </p>
          </section>

          <section>
            <h2>2. Objeto del sitio web</h2>
            <p>
              Este sitio tiene como finalidad presentar servicios digitales y de desarrollo web,
              mostrar soluciones, demos y contenidos informativos relacionados con dichos servicios,
              así como facilitar vías de contacto, solicitud de presupuesto y reserva de reuniones
              profesionales.
            </p>
            <p>
              El contenido del sitio tiene carácter informativo y comercial. Salvo que se indique lo
              contrario de forma expresa, la información publicada no constituye una oferta vinculante
              ni sustituye una propuesta contractual cerrada.
            </p>
          </section>

          <section>
            <h2>3. Condiciones de acceso y uso</h2>
            <p>
              El acceso a la web atribuye la condición de usuario e implica la aceptación de este
              aviso legal desde el momento en que se inicia la navegación.
            </p>
            <ul>
              <li>Utilizar el sitio de forma lícita, diligente y conforme a la buena fe.</li>
              <li>
                No realizar actuaciones que puedan dañar, sobrecargar, inutilizar o comprometer la
                disponibilidad, seguridad o reputación del sitio.
              </li>
              <li>
                No introducir software malicioso, automatismos abusivos, scraping no autorizado ni
                cualquier conducta orientada a extraer, alterar o reutilizar contenidos sin permiso.
              </li>
              <li>
                Facilitar datos veraces y actualizados cuando se utilicen formularios o canales de
                contacto.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Propiedad intelectual e industrial</h2>
            <p>
              Los textos, diseños, marcas, nombres comerciales, código, estructura visual, creatividades,
              fotografías, gráficos, demos, documentos descargables y demás elementos del sitio están
              protegidos por la normativa de propiedad intelectual e industrial y corresponden al
              titular o a terceros que hayan autorizado su uso.
            </p>
            <p>
              Queda prohibida su reproducción, distribución, comunicación pública, transformación,
              extracción o reutilización, total o parcial, sin autorización previa y expresa del
              titular, salvo en los casos permitidos legalmente.
            </p>
          </section>

          <section>
            <h2>5. Responsabilidad sobre contenidos y disponibilidad</h2>
            <p>
              El titular procura que la información del sitio sea clara, actualizada y útil, pero no
              garantiza la ausencia absoluta de errores, omisiones o interrupciones puntuales del
              servicio. En consecuencia:
            </p>
            <ul>
              <li>
                no se garantiza que todos los contenidos estén permanentemente actualizados o libres
                de incorrecciones materiales;
              </li>
              <li>
                no se garantiza la disponibilidad continua e ininterrumpida del sitio, especialmente
                durante tareas de mantenimiento, incidencias técnicas o causas ajenas al titular;
              </li>
              <li>
                el usuario es responsable del uso que haga de la información publicada y de las
                decisiones que adopte a partir de ella.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Enlaces externos y contenidos de terceros</h2>
            <p>
              Este sitio puede incluir enlaces a webs, plataformas o servicios de terceros por razones
              informativas, operativas o comerciales. La mera inclusión de dichos enlaces no implica
              control, aprobación o recomendación permanente sobre sus contenidos, políticas o
              condiciones de uso.
            </p>
            <p>
              El titular no responde de los contenidos, cambios, disponibilidad o prácticas de esos
              terceros. Antes de facilitar datos o contratar servicios en sitios externos, el usuario
              debe revisar sus políticas legales y de privacidad.
            </p>
          </section>

          <section>
            <h2>7. Protección de datos y cookies</h2>
            <p>
              El tratamiento de datos personales derivado del uso de formularios, solicitudes
              comerciales o reuniones se regula en la{" "}
              <LocalizedLink href={legalRoutes.privacy}>Política de Privacidad</LocalizedLink>. El uso de cookies y la
              gestión del consentimiento se regula en la{" "}
              <LocalizedLink href={legalRoutes.cookies}>Política de Cookies</LocalizedLink>.
            </p>
          </section>

          <section>
            <h2>8. Legislación aplicable y jurisdicción</h2>
            <p>
              Este sitio se rige por la legislación española. Salvo que una norma imperativa disponga
              otra cosa, cualquier controversia que pueda derivarse del acceso, navegación o uso del
              sitio se someterá a los juzgados y tribunales de{" "}
              <strong>{legalIdentity.jurisdiction}</strong>, con renuncia expresa a
              cualquier otro fuero que pudiera corresponder.
            </p>
          </section>
        </>
      )}
    </LegalPageShell>
  );
}
