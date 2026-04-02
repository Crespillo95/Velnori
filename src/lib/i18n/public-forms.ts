import { type Locale } from "@/lib/i18n/config";
import { pickLocalized } from "@/lib/i18n/dictionary";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";

export function getPublicFormUiCopy(locale: Locale) {
  return pickLocalized(locale, {
    es: {
      sending: "Enviando...",
      nextStep: "Qué pasa después",
      openWhatsApp: "Abrir WhatsApp",
      writeByEmail: "Escribir por email",
      sendAnotherContact: "Enviar otra consulta",
      sendAnotherBrief: "Enviar otro briefing",
      requestAnotherCall: "Solicitar otra llamada",
      fieldsMarked: "Campos obligatorios marcados con *",
      privacyPolicy: "Política de Privacidad",
      consentLabelPrefix: "He leído y acepto la",
      consentHelp:
        "Este consentimiento es obligatorio para que podamos tratar tu solicitud y responderte.",
      defaultPrivacyDataUse:
        "Usaremos estos datos para responder a tu solicitud y preparar el siguiente paso adecuado. No los cedemos para campañas ajenas al servicio.",
      statusCouldNotComplete: "No se pudo completar todavía",
      statusReviewFields: "Revisa los campos marcados",
      statusPersistedSuccess: "Solicitud registrada"
    },
    en: {
      sending: "Sending...",
      nextStep: "What happens next",
      openWhatsApp: "Open WhatsApp",
      writeByEmail: "Write by email",
      sendAnotherContact: "Send another enquiry",
      sendAnotherBrief: "Send another brief",
      requestAnotherCall: "Request another call",
      fieldsMarked: "Required fields marked with *",
      privacyPolicy: "Privacy Policy",
      consentLabelPrefix: "I have read and accept the",
      consentHelp:
        "This consent is required so we can process your enquiry and reply to you.",
      defaultPrivacyDataUse:
        "We will use this data to respond to your enquiry and prepare the right next step. We do not share it for campaigns unrelated to the service.",
      statusCouldNotComplete: "We could not complete this yet",
      statusReviewFields: "Review the marked fields",
      statusPersistedSuccess: "Request recorded"
    }
  });
}

export function getPublicValidationCopy(locale: Locale) {
  return pickLocalized(locale, {
    es: {
      maxCharacters: (max: number) => `Máximo ${max} caracteres.`,
      invalidEmail: "Indica un email válido.",
      privacyConsent: "Debes aceptar la Política de Privacidad para continuar.",
      name: "Indica tu nombre.",
      subject: "Añade un asunto claro.",
      message: "Cuéntanos algo más sobre el proyecto.",
      projectType: "Describe el tipo de proyecto.",
      budgetRange: "Indica un rango de presupuesto orientativo.",
      objectives:
        "Cuéntanos algo más sobre el objetivo, el alcance o el resultado que buscas.",
      timezone: "Indica tu zona horaria.",
      startsAt: "Elige una franja válida.",
      availability: "Indica al menos una franja o preferencia horaria.",
      notes: "Cuéntanos algo más sobre el proyecto o la llamada que necesitas.",
      brief: "Cuéntanos algo más sobre el asunto o contexto.",
      contactName: "Indica el nombre del contacto.",
      companyName: "Indica el nombre comercial o empresa.",
      billingAddress: "Indica la direccion de facturacion.",
      projectName: "Indica el nombre del proyecto.",
      serviceType: "Describe el servicio contratado.",
      projectBrief: "Resume brevemente alcance, objetivo o entregables.",
      emailOrUsername: "Indica tu email o usuario.",
      password: "La contraseña no es válida."
    },
    en: {
      maxCharacters: (max: number) => `Maximum ${max} characters.`,
      invalidEmail: "Enter a valid email address.",
      privacyConsent: "You must accept the Privacy Policy to continue.",
      name: "Enter your name.",
      subject: "Add a clear subject.",
      message: "Tell us a bit more about the project.",
      projectType: "Describe the type of project.",
      budgetRange: "Add an indicative budget range.",
      objectives:
        "Tell us more about the goal, scope, or outcome you want to achieve.",
      timezone: "Enter your time zone.",
      startsAt: "Choose a valid time slot.",
      availability: "Enter at least one time window or availability preference.",
      notes: "Tell us a bit more about the project or call you need.",
      brief: "Tell us a bit more about the matter or context.",
      contactName: "Enter the contact name.",
      companyName: "Enter the company or trading name.",
      billingAddress: "Enter the billing address.",
      projectName: "Enter the project name.",
      serviceType: "Describe the contracted service.",
      projectBrief: "Briefly summarise the scope, goal, or deliverables.",
      emailOrUsername: "Enter your email or username.",
      password: "The password is not valid."
    }
  });
}

export function getPublicActionCopy(locale: Locale) {
  const replyWindow = getPublicReplyWindowWithTimezone(locale);

  return pickLocalized(locale, {
    es: {
      slotUnavailable:
        "Ese horario ya no sigue libre. Elige otro o escríbenos directamente y te proponemos el siguiente paso.",
      success: {
        contact: `Mensaje enviado. Te responderemos por email ${replyWindow} con el siguiente paso más útil.`,
        quote: `Briefing recibido. Te responderemos por email ${replyWindow} con valoración, aclaración o propuesta según el caso.`,
        booking: `Solicitud recibida. Ese horario queda pendiente de confirmación manual y te responderemos por email ${replyWindow}.`,
        bookingReserved: `Solicitud recibida. Ese horario queda reservado y te enviaremos por email la confirmación y el acceso a la llamada ${replyWindow}.`,
        callRequest: `Solicitud recibida. Te responderemos por email ${replyWindow} con propuesta de franja, aclaración o siguiente paso útil.`,
        lawyerDemo:
          "Resumen recibido. Te llevamos al briefing completo y además te enviamos la entrada a tu buzón.",
        eventRegistration:
          "Solicitud de invitación enviada. Te escribiremos por email con el siguiente paso.",
        newsletter:
          "Alta recibida. Te escribiremos por email cuando la captación real esté conectada a tu proyecto."
      },
      warnings: {
        contact:
          "Mensaje recibido y guardado correctamente. La notificación interna por email ha fallado, pero revisaremos tu solicitud igualmente.",
        quote:
          "Briefing recibido y guardado correctamente. La notificación interna por email ha fallado, pero revisaremos tu solicitud igualmente.",
        callRequest:
          "Solicitud recibida y guardada correctamente. La notificación interna por email ha fallado, pero revisaremos tu solicitud igualmente.",
        booking:
          "Solicitud recibida y guardada correctamente. La notificación interna por email ha fallado, pero revisaremos tu solicitud igualmente.",
        lawyerDemo:
          "Resumen recibido y guardado correctamente. La notificación interna por email ha fallado, pero revisaremos tu solicitud igualmente.",
        eventRegistration:
          "Solicitud recibida y guardada correctamente. La notificación interna por email ha fallado, pero revisaremos tu solicitud igualmente."
      },
      activation: {
        sent: " Además, hemos enviado el enlace para activar el acceso al portal del cliente.",
        failed:
          " El cliente quedó registrado, pero el email de activación no pudo enviarse automáticamente.",
        additionalProject:
          " El nuevo proyecto se ha creado bajo el cliente existente y queda pendiente de aprobación administrativa."
      },
      validationError: {
        contact: "Revisa los campos obligatorios y vuelve a intentarlo.",
        quote: "Revisa los campos obligatorios y vuelve a intentarlo.",
        booking:
          "Revisa tus datos y elige un horario válido antes de volver a intentarlo.",
        callRequest:
          "Revisa los campos obligatorios y añade una disponibilidad válida antes de volver a intentarlo.",
        lawyerDemo:
          "Revisa los campos obligatorios antes de continuar al briefing completo.",
        eventRegistration:
          "Revisa los campos obligatorios antes de solicitar la invitación."
      },
      spam: {
        default:
          "No se pudo enviar por esta vía. Si lo prefieres, escríbenos directamente.",
        booking:
          "No se pudo registrar la solicitud por esta vía. Si lo prefieres, pídenos la llamada por contacto directo."
      },
      rateLimit: (seconds: number) =>
        `Demasiados intentos. Espera ${seconds} segundos antes de volver a intentarlo.`,
      mailConfig:
        "No se pudo enviar porque faltan variables SMTP del servidor. Revisa SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM y MAIL_TO.",
      mailDelivery: {
        contact:
          "No se pudo enviar el mensaje por correo. Revisa la configuración SMTP del servidor y vuelve a intentarlo.",
        quote:
          "No se pudo enviar el briefing por correo. Revisa la configuración SMTP del servidor y vuelve a intentarlo.",
        booking:
          "No se pudo registrar la solicitud porque el envío por correo ha fallado. Revisa la configuración SMTP del servidor y vuelve a intentarlo."
      },
      fallback: {
        contact:
          "No se pudo enviar el mensaje por esta vía. Escríbenos directamente y seguimos desde ahí.",
        quote:
          "No se pudo recibir el briefing por esta vía. Escríbenos directamente y te orientamos sobre el siguiente paso.",
        booking:
          "No se pudo registrar la solicitud de llamada. Escríbenos directamente y coordinamos el siguiente paso.",
        callRequest:
          "No se pudo registrar la solicitud de llamada. Escríbenos directamente y coordinamos el siguiente paso.",
        lawyerDemo:
          "No se pudo registrar el lead desde la demo legal. Revisa SMTP y vuelve a intentarlo."
      },
      persistenceFallback:
        "No se pudo crear el cliente y la propuesta en la base de datos. Hemos guardado una captura de contingencia y revisaremos el fallo."
    },
    en: {
      slotUnavailable:
        "That time slot is no longer available. Choose another one or contact us directly and we will suggest the right next step.",
      success: {
        contact: `Message sent. We will reply by email ${replyWindow} with the most useful next step.`,
        quote: `Brief received. We will reply by email ${replyWindow} with an assessment, clarification, or proposal depending on the case.`,
        booking: `Request received. That slot is pending manual confirmation and we will reply by email ${replyWindow}.`,
        bookingReserved: `Request received. That slot is now reserved and we will email you the confirmation and meeting access ${replyWindow}.`,
        callRequest: `Request received. We will reply by email ${replyWindow} with a proposed time slot, clarification, or the most useful next step.`,
        lawyerDemo:
          "Summary received. We are taking you to the full brief and we have also sent the entry to your inbox.",
        eventRegistration:
          "Invitation request sent. We will email you with the next step.",
        newsletter:
          "Subscription received. We will email you when real lead capture is connected to your project."
      },
      warnings: {
        contact:
          "Your message was received and saved correctly. The internal email notification failed, but we will still review your enquiry.",
        quote:
          "Your brief was received and saved correctly. The internal email notification failed, but we will still review your enquiry.",
        callRequest:
          "Your request was received and saved correctly. The internal email notification failed, but we will still review your enquiry.",
        booking:
          "Your request was received and saved correctly. The internal email notification failed, but we will still review your enquiry.",
        lawyerDemo:
          "Your summary was received and saved correctly. The internal email notification failed, but we will still review your enquiry.",
        eventRegistration:
          "Your request was received and saved correctly. The internal email notification failed, but we will still review your enquiry."
      },
      activation: {
        sent: " We have also sent the link to activate the client portal access.",
        failed:
          " The client was registered, but the activation email could not be sent automatically.",
        additionalProject:
          " The new project has been created under the existing client and is pending administrative approval."
      },
      validationError: {
        contact: "Review the required fields and try again.",
        quote: "Review the required fields and try again.",
        booking: "Review your details and choose a valid time slot before trying again.",
        callRequest:
          "Review the required fields and add valid availability before trying again.",
        lawyerDemo: "Review the required fields before continuing to the full brief.",
        eventRegistration:
          "Review the required fields before requesting the invitation."
      },
      spam: {
        default:
          "We could not send this through this channel. If you prefer, write to us directly.",
        booking:
          "We could not register the request through this channel. If you prefer, request the call through direct contact."
      },
      rateLimit: (seconds: number) =>
        `Too many attempts. Wait ${seconds} seconds before trying again.`,
      mailConfig:
        "The message could not be sent because server SMTP variables are missing. Check SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM, and MAIL_TO.",
      mailDelivery: {
        contact:
          "We could not send the message by email. Check the server SMTP configuration and try again.",
        quote:
          "We could not send the brief by email. Check the server SMTP configuration and try again.",
        booking:
          "We could not register the request because email delivery failed. Check the server SMTP configuration and try again."
      },
      fallback: {
        contact:
          "We could not send the message through this channel. Write to us directly and we will continue from there.",
        quote:
          "We could not receive the brief through this channel. Write to us directly and we will guide you on the next step.",
        booking:
          "We could not register the call request. Write to us directly and we will coordinate the next step.",
        callRequest:
          "We could not register the call request. Write to us directly and we will coordinate the next step.",
        lawyerDemo:
          "We could not register the lead from the legal demo. Check SMTP and try again."
      },
      persistenceFallback:
        "We could not create the client and proposal in the database. We saved a contingency capture and will review the failure."
    }
  });
}
