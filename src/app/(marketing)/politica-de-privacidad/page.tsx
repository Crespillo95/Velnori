import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import {
  legalIdentity,
  getLegalEntityDetails,
  getLegalProviderDetails,
  legalRoutes
} from "@/lib/legal/config";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Política de privacidad",
      en: "Privacy policy"
    },
    description: {
      es: "Información detallada sobre el tratamiento de datos personales en formularios, solicitudes comerciales, reuniones y comunicaciones de VELNORI-WEB.",
      en: "Detailed information about the processing of personal data in forms, commercial requests, meetings, and communications of VELNORI-WEB."
    },
    path: legalRoutes.privacy
  });
}

export default async function PrivacyPage() {
  const locale = await getRequestLocale();
  const reviewItems = getLegalEntityDetails(locale);
  const providerDetails = getLegalProviderDetails(locale);

  return (
    <LegalPageShell
      description={
        locale === "en"
          ? "Information about the data controller, purposes, legal bases, retention, recipients, data subject rights, and security measures."
          : "Información sobre responsable del tratamiento, finalidades, bases jurídicas, conservación, destinatarios, derechos y medidas de seguridad."
      }
      reviewItems={reviewItems}
      summaryPoints={
        locale === "en"
          ? [
              "Processing of forms, proposals, and meetings",
              "Legal bases, retention, and recipients",
              "GDPR rights, AEPD, and applied security"
            ]
          : [
              "Tratamiento de formularios, propuestas y reuniones",
              "Bases jurídicas, conservación y destinatarios",
              "Derechos RGPD, AEPD y seguridad aplicada"
            ]
      }
      summaryTitle={
        locale === "en"
          ? "Policy designed for a serious commercial operation, with clear handling of leads and commercial requests."
          : "Política pensada para una operativa comercial seria, con tratamiento claro de leads y solicitudes."
      }
      title={locale === "en" ? "Privacy policy" : "Política de privacidad"}
    >
      {locale === "en" ? (
        <>
          <div className="legal-note">
            <p>
              <strong>Last updated:</strong> March 16, 2026.
            </p>
            <p>
              This policy applies to the commercial website of {legalIdentity.tradeName} and to the
              processing of personal data associated with forms, commercial requests, meetings, and
              operational communications linked to the site.
            </p>
          </div>

          <section>
            <h2>1. Data controller</h2>
            <p>
              The controller of the personal data collected through this site is{" "}
              <strong>{legalIdentity.entityName}</strong>, owner of the{" "}
              <strong>{legalIdentity.tradeName}</strong> trade name.
            </p>
            <ul>
              <li>Legal entity / owner: {legalIdentity.entityName}</li>
              {legalIdentity.taxId ? <li>Tax ID: {legalIdentity.taxId}</li> : null}
              {legalIdentity.address ? <li>Address: {legalIdentity.address}</li> : null}
              <li>Privacy contact email: {legalIdentity.legalEmail}</li>
              {legalIdentity.phone ? <li>Phone: {legalIdentity.phone}</li> : null}
            </ul>
          </section>

          <section>
            <h2>2. What data we process</h2>
            <p>
              We process the data that the user provides directly through forms or through the
              operational interaction with the site. In particular, this may include:
            </p>
            <ul>
              <li>identifying data such as name, surname, or company name;</li>
              <li>contact details such as email address and phone number;</li>
              <li>
                commercial or project information, such as type of service, indicative budget,
                objectives, references, timelines, or meeting notes;
              </li>
              <li>attachments or materials voluntarily submitted by the user;</li>
              <li>
                minimum technical metadata linked to the submission, such as form origin, accepted
                consent, and basic request context.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Purposes of processing</h2>
            <p>The data is processed for the following main purposes:</p>
            <ul>
              <li>replying to enquiries sent through contact forms;</li>
              <li>managing commercial requests and proposal enquiries;</li>
              <li>coordinating meetings, calls, availability, and communications linked to the service;</li>
              <li>
                preparing proposals, pre-contractual steps, serious commercial follow-up, and
                necessary clarifications before contracting;
              </li>
              <li>
                keeping a minimum internal record of the request for traceability, security, and
                proper follow-up;
              </li>
              <li>
                meeting administrative, tax, or accounting obligations where contracting or invoicing
                later takes place.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Legal basis</h2>
            <p>
              The main legal basis is the <strong>consent of the data subject</strong> when sending
              data through forms and expressly accepting the privacy policy. In addition, where the
              request relates to a specific proposal, booking, or commercial contact, the processing
              may also rely on the <strong>application of pre-contractual measures</strong> at the
              request of the user.
            </p>
            <p>
              Where effective contracting exists, certain additional processing may rely on contract
              performance and compliance with legal obligations.
            </p>
          </section>

          <section>
            <h2>5. Retention periods</h2>
            <p>
              Data will be retained for the time necessary to handle the request and, afterwards, for
              the reasonable period needed for commercial follow-up, defence against potential claims,
              and compliance with legal obligations.
            </p>
            <ul>
              <li>
                <strong>Enquiries and forms without contracting:</strong> for the time necessary to
                manage the request and an additional prudent follow-up period.
              </li>
              <li>
                <strong>Proposals and pre-contractual measures:</strong> while there is a real
                context for assessment, followed by archiving for the period necessary for internal
                traceability.
              </li>
              <li>
                <strong>Contractual or invoicing documentation:</strong> during the legal periods
                required under commercial, tax, and accounting regulations.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Recipients, providers, and processors</h2>
            <p>
              Data is not disclosed to third parties unrelated to the service unless required by law.
              However, it may be accessed, following the controller&apos;s instructions, by providers
              acting as processors or subprocessors needed for technical operations.
            </p>
            <p>
              These may include hosting, email, storage, calendar, CRM, analytics, or automation
              services, always to the extent strictly necessary to provide the service or manage the
              request.
            </p>
          </section>

          <section>
            <h2>7. Tools and providers used</h2>
            <p>
              The following table summarises the providers declared for the current operation of the
              site. If new tools are incorporated, they must be added here and, where appropriate,
              also in the cookie policy.
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Provider / status</th>
                </tr>
              </thead>
              <tbody>
                {[...providerDetails].map(([service, provider]) => (
                  <tr key={service}>
                    <td>{service}</td>
                    <td>{provider}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>8. International transfers</h2>
            <p>
              Some technology providers may process data outside the European Economic Area or rely
              on international infrastructure. Where that happens, the safeguards provided by the
              GDPR will apply, including adequacy decisions, standard contractual clauses, or other
              valid mechanisms.
            </p>
          </section>

          <section>
            <h2>9. Data subject rights</h2>
            <p>
              Any person may exercise their rights of access, rectification, erasure, objection,
              restriction of processing, and portability, as well as withdraw the consent given, by
              writing to <strong>{legalIdentity.legalEmail}</strong>.
            </p>
            <p>
              The request must sufficiently identify the applicant and specify the right they wish to
              exercise. If there are reasonable doubts about identity, additional information may be
              requested for verification.
            </p>
          </section>

          <section>
            <h2>10. Complaint to the Spanish Data Protection Agency</h2>
            <p>
              If the user considers that the processing of their data does not comply with applicable
              rules, they may file a complaint with the Spanish Data Protection Agency (AEPD) through
              its electronic office or the channels enabled by that authority.
            </p>
          </section>

          <section>
            <h2>11. General security measures</h2>
            <p>
              This website applies reasonable technical and organisational measures to reduce the risk
              of unauthorised access, loss, alteration, or misuse of data. In the visible
              implementation of this version:
            </p>
            <ul>
              <li>forms are not submitted without express acceptance of the privacy policy;</li>
              <li>accepted consent is recorded together with the stored request;</li>
              <li>
                there is basic anti-spam protection through a honeypot and server-side attachment
                controls;
              </li>
              <li>non-essential cookies remain blocked until explicit consent is given;</li>
              <li>
                the application is prepared to serve web security headers and restrictive session
                cookie attributes in the administrative panel.
              </li>
            </ul>
          </section>
        </>
      ) : (
        <>
          <div className="legal-note">
            <p>
              <strong>Última actualización:</strong> 16 de marzo de 2026.
            </p>
            <p>
              Esta política se aplica a la web comercial de {legalIdentity.tradeName} y al tratamiento
              de datos personales asociado a formularios, solicitudes comerciales, reuniones y
              comunicaciones operativas vinculadas al sitio.
            </p>
          </div>

          <section>
            <h2>1. Responsable del tratamiento</h2>
            <p>
              El responsable del tratamiento de los datos personales recabados a través de este sitio
              es <strong>{legalIdentity.entityName}</strong>, titular de la marca comercial{" "}
              <strong>{legalIdentity.tradeName}</strong>.
            </p>
            <ul>
              <li>Razón social / titular: {legalIdentity.entityName}</li>
              {legalIdentity.taxId ? <li>NIF / CIF: {legalIdentity.taxId}</li> : null}
              {legalIdentity.address ? <li>Domicilio: {legalIdentity.address}</li> : null}
              <li>Email de contacto para privacidad: {legalIdentity.legalEmail}</li>
              {legalIdentity.phone ? <li>Teléfono: {legalIdentity.phone}</li> : null}
            </ul>
          </section>

          <section>
            <h2>2. Qué datos tratamos</h2>
            <p>
              Tratamos los datos que el propio usuario facilita de forma directa a través de los
              formularios o de la interacción operativa del sitio. En particular, pueden incluir:
            </p>
            <ul>
              <li>datos identificativos como nombre, apellidos o nombre de empresa;</li>
              <li>datos de contacto como email y teléfono;</li>
              <li>
                información comercial o de proyecto, como tipo de servicio, presupuesto orientativo,
                objetivos, referencias, plazos o notas para reuniones;
              </li>
              <li>archivos adjuntos o materiales remitidos voluntariamente por el usuario;</li>
              <li>
                metadatos técnicos mínimos vinculados al envío, como origen del formulario,
                consentimiento aceptado y contexto básico de la solicitud.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Finalidades del tratamiento</h2>
            <p>Los datos se tratan con las siguientes finalidades principales:</p>
            <ul>
              <li>responder consultas enviadas por formularios de contacto;</li>
              <li>gestionar solicitudes comerciales y peticiones de presupuesto;</li>
              <li>
                coordinar reuniones, llamadas, disponibilidad y comunicaciones vinculadas al servicio;
              </li>
              <li>
                preparar propuestas, medidas precontractuales, seguimiento comercial serio y
                aclaraciones necesarias antes de contratar;
              </li>
              <li>
                mantener un registro interno mínimo de la solicitud para trazabilidad, seguridad y
                correcta atención posterior;
              </li>
              <li>
                atender obligaciones administrativas, fiscales o contables cuando finalmente exista
                contratación o facturación.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Base jurídica</h2>
            <p>
              La base jurídica principal es el <strong>consentimiento del interesado</strong> al
              remitir sus datos mediante formularios y aceptar expresamente la política de privacidad.
              Además, cuando la solicitud se refiera a una propuesta, reserva o contacto comercial
              concreto, el tratamiento puede apoyarse en la{" "}
              <strong>aplicación de medidas precontractuales</strong> a petición del propio usuario.
            </p>
            <p>
              Cuando exista una contratación efectiva, determinados tratamientos adicionales podrán
              apoyarse en la ejecución del contrato y en el cumplimiento de obligaciones legales.
            </p>
          </section>

          <section>
            <h2>5. Plazos de conservación</h2>
            <p>
              Los datos se conservarán durante el tiempo necesario para atender la solicitud y,
              después, durante el plazo razonable para seguimiento comercial, defensa frente a posibles
              reclamaciones y cumplimiento de obligaciones legales.
            </p>
            <ul>
              <li>
                <strong>Consultas y formularios sin contratación:</strong> durante el tiempo necesario
                para gestionar la solicitud y un plazo adicional prudencial de seguimiento.
              </li>
              <li>
                <strong>Presupuestos y medidas precontractuales:</strong> mientras exista contexto real
                de valoración y posterior archivo durante el plazo necesario para trazabilidad interna.
              </li>
              <li>
                <strong>Documentación contractual o de facturación:</strong> durante los plazos legales
                exigibles en materia mercantil, fiscal y contable.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Destinatarios, proveedores y encargados de tratamiento</h2>
            <p>
              Los datos no se ceden a terceros ajenos al servicio salvo obligación legal. No obstante,
              pueden acceder a ellos, siguiendo instrucciones del responsable, proveedores que actúan
              como encargados de tratamiento o subencargados necesarios para la operativa técnica.
            </p>
            <p>
              Entre ellos pueden encontrarse servicios de hosting, correo electrónico, almacenamiento,
              agenda, CRM, analítica o automatizaciones, siempre en la medida estrictamente necesaria
              para prestar el servicio o gestionar la solicitud.
            </p>
          </section>

          <section>
            <h2>7. Herramientas y proveedores utilizados</h2>
            <p>
              La siguiente tabla resume los proveedores declarados para la operativa actual del sitio.
              Si se incorporan nuevas herramientas, deberán añadirse aquí y, cuando proceda, también
              en la política de cookies.
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Servicio</th>
                  <th>Proveedor / estado</th>
                </tr>
              </thead>
              <tbody>
                {[...providerDetails].map(([service, provider]) => (
                  <tr key={service}>
                    <td>{service}</td>
                    <td>{provider}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>8. Transferencias internacionales</h2>
            <p>
              Algunos proveedores tecnológicos pueden tratar datos desde fuera del Espacio Económico
              Europeo o apoyarse en infraestructura internacional. Cuando eso ocurra, se aplicarán las
              garantías previstas por el RGPD, incluyendo decisiones de adecuación, cláusulas
              contractuales tipo u otros mecanismos válidos.
            </p>
          </section>

          <section>
            <h2>9. Derechos de las personas usuarias</h2>
            <p>
              Cualquier persona puede ejercer sus derechos de acceso, rectificación, supresión,
              oposición, limitación del tratamiento y portabilidad, así como retirar el consentimiento
              otorgado, escribiendo a <strong>{legalIdentity.legalEmail}</strong>.
            </p>
            <p>
              La solicitud debe identificar suficientemente al solicitante y concretar el derecho que
              desea ejercer. Si existen dudas razonables sobre la identidad, podrá solicitarse
              información adicional para verificarla.
            </p>
          </section>

          <section>
            <h2>10. Reclamación ante la AEPD</h2>
            <p>
              Si el usuario considera que el tratamiento de sus datos no se ajusta a la normativa
              aplicable, puede presentar una reclamación ante la Agencia Española de Protección de
              Datos (AEPD) a través de su sede electrónica o de los canales habilitados por dicho
              organismo.
            </p>
          </section>

          <section>
            <h2>11. Medidas generales de seguridad</h2>
            <p>
              Esta web aplica medidas técnicas y organizativas razonables para reducir riesgos de
              acceso no autorizado, pérdida, alteración o uso indebido de los datos. A nivel de
              implementación visible en esta versión:
            </p>
            <ul>
              <li>
                los formularios no se envían sin aceptación expresa de la política de privacidad;
              </li>
              <li>el consentimiento aceptado se registra junto con la solicitud almacenada;</li>
              <li>
                existe protección básica anti-spam mediante honeypot y control de adjuntos en el lado
                servidor;
              </li>
              <li>
                la activación de cookies no necesarias queda bloqueada hasta consentimiento expreso;
              </li>
              <li>
                la aplicación está preparada para servir cabeceras de seguridad web y cookies de sesión
                con atributos restrictivos en el panel administrativo.
              </li>
            </ul>
          </section>
        </>
      )}
    </LegalPageShell>
  );
}
