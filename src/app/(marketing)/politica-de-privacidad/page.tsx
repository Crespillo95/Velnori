import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import {
  legalEntityDetails,
  legalIdentity,
  legalProviderDetails,
  legalRoutes
} from "@/lib/legal/config";

export const metadata = buildPageMetadata({
  title: "Política de privacidad",
  description:
    "Información detallada sobre el tratamiento de datos personales en formularios, solicitudes comerciales, reuniones y comunicaciones de VELNORI-WEB.",
  path: legalRoutes.privacy
});

export default function PrivacyPage() {
  return (
    <LegalPageShell
      description="Información sobre responsable del tratamiento, finalidades, bases jurídicas, conservación, destinatarios, derechos y medidas de seguridad."
      reviewItems={legalEntityDetails}
      summaryPoints={[
        "Tratamiento de formularios, propuestas y reuniones",
        "Bases jurídicas, conservación y destinatarios",
        "Derechos RGPD, AEPD y seguridad aplicada"
      ]}
      summaryTitle="Política pensada para una operativa comercial seria, con tratamiento claro de leads y solicitudes."
      title="Política de privacidad"
    >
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
            {[...legalProviderDetails].map(([service, provider]) => (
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
    </LegalPageShell>
  );
}
