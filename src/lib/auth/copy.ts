import type { Locale } from "@/lib/i18n/config";

export function getAuthActionCopy(locale: Locale = "es") {
  return locale === "en"
    ? {
        accountCreatedButLoginFailed:
          "The account was created, but automatic sign-in could not be completed. Sign in with your credentials.",
        authUnavailable: "Authentication is unavailable while the database is not responding.",
        badCredentials: "Incorrect credentials.",
        completeRegistrationFailed: "Registration could not be completed.",
        completeRegistrationWithDataFailed:
          "Registration could not be completed with those details.",
        invalidOrMissingFields: "Check the required fields.",
        invalidResetIdentifier: "Check the email or username provided.",
        loginFailed: "Sign-in could not be completed.",
        passwordResetRequestFailed: "The request could not be processed right now.",
        passwordResetRequestPreview:
          "Email delivery is not available in this local environment. Use the temporary recovery link generated below.",
        passwordResetRequestSuccess:
          "If a compatible account exists for that email or username, we have sent a link to reset the password.",
        publicRegistrationDisabled:
          "Public registration is not available. If you need access, request an invitation or sign in with your existing account.",
        rateLimitLogin: (seconds: number) =>
          `Too many attempts. Wait ${seconds} seconds before trying again.`,
        rateLimitRegister: (seconds: number) =>
          `Too many registration attempts. Wait ${seconds} seconds before trying again.`,
        rateLimitReset: (seconds: number) =>
          `Too many requests. Wait ${seconds} seconds before trying again.`,
        registrationInvalid: "Check the registration details.",
        resetFieldsInvalid: "Check the recovery fields.",
        resetLinkExpired: "The recovery link has expired. Request a new one.",
        resetLinkInvalid: "The recovery link is invalid.",
        resetSuccess: "Password updated.",
        signInAfterResetFailed:
          "The password was updated, but we could not sign you in automatically. Sign in from /login.",
        signInPageError: "Authentication error. Try again.",
        unexpectedAuthError: "Authentication error. Try again."
      }
    : {
        accountCreatedButLoginFailed:
          "La cuenta se creo, pero no se pudo iniciar sesion automaticamente. Entra con tus credenciales.",
        authUnavailable: "La autenticacion no esta disponible mientras la base de datos no responda.",
        badCredentials: "Credenciales incorrectas.",
        completeRegistrationFailed: "No se pudo completar el registro.",
        completeRegistrationWithDataFailed:
          "No se pudo completar el registro con esos datos.",
        invalidOrMissingFields: "Revisa los campos obligatorios.",
        invalidResetIdentifier: "Revisa el email o usuario indicado.",
        loginFailed: "No se pudo iniciar sesion.",
        passwordResetRequestFailed: "No se pudo procesar la solicitud ahora mismo.",
        passwordResetRequestPreview:
          "No hay envio de correo disponible en este entorno local. Usa el enlace temporal de recuperacion generado abajo.",
        passwordResetRequestSuccess:
          "Si existe una cuenta compatible con ese email o usuario, te hemos enviado un enlace para restablecer la contrasena.",
        publicRegistrationDisabled:
          "El registro publico no esta disponible. Si necesitas acceso, solicita una invitacion o entra con tu cuenta existente.",
        rateLimitLogin: (seconds: number) =>
          `Demasiados intentos. Espera ${seconds} segundos antes de volver a intentarlo.`,
        rateLimitRegister: (seconds: number) =>
          `Demasiados intentos de registro. Espera ${seconds} segundos antes de volver a intentarlo.`,
        rateLimitReset: (seconds: number) =>
          `Demasiadas solicitudes. Espera ${seconds} segundos antes de volver a intentarlo.`,
        registrationInvalid: "Revisa los datos del registro.",
        resetFieldsInvalid: "Revisa los campos de recuperacion.",
        resetLinkExpired: "El enlace de recuperacion ha caducado. Solicita uno nuevo.",
        resetLinkInvalid: "El enlace de recuperacion no es valido.",
        resetSuccess: "Contrasena actualizada.",
        signInAfterResetFailed:
          "La contrasena se actualizo, pero no hemos podido iniciar sesion automaticamente. Entra desde /login.",
        signInPageError: "Error de autenticacion. Intentalo otra vez.",
        unexpectedAuthError: "Error de autenticacion. Intentalo de nuevo."
      };
}
