import Link from "next/link";

import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { legalEntityDetails, legalIdentity, legalRoutes } from "@/lib/legal/config";

export const metadata = buildPageMetadata({
  title: "Aviso legal",
  description:
    "Información identificativa del titular del sitio, condiciones de uso, propiedad intelectual y régimen de responsabilidad de la web de VELNORI-WEB.",
  path: legalRoutes.legalNotice
});

export default function LegalNoticePage() {
  return (
    <LegalPageShell
      description="Información identificativa del titular del sitio, reglas de uso, propiedad intelectual, enlaces externos y legislación aplicable."
      reviewItems={legalEntityDetails}
      summaryPoints={[
        "Identificación del titular y alcance del sitio",
        "Condiciones de acceso, uso y responsabilidad",
        "Propiedad intelectual, enlaces y jurisdicción"
      ]}
      summaryTitle="Documento base para operar con identificación jurídica clara y condiciones de uso ordenadas."
      title="Aviso legal"
    >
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
          <Link href={legalRoutes.privacy}>Política de Privacidad</Link>. El uso de cookies y la
          gestión del consentimiento se regula en la{" "}
          <Link href={legalRoutes.cookies}>Política de Cookies</Link>.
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
    </LegalPageShell>
  );
}
