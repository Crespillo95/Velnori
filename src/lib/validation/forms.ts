import { z } from "zod";

export function sanitizeInput(value: string) {
  return value.replace(/\u0000/g, "").replace(/\r\n/g, "\n").trim();
}

function requiredText(min: number, message: string, max = 4000) {
  return z.preprocess(
    (value) => (typeof value === "string" ? sanitizeInput(value) : ""),
    z.string().min(min, message).max(max, `Máximo ${max} caracteres.`)
  );
}

function optionalText(max = 4000) {
  return z.preprocess(
    (value) => {
      if (typeof value !== "string") {
        return undefined;
      }

      const sanitized = sanitizeInput(value);
      return sanitized.length > 0 ? sanitized : undefined;
    },
    z.string().max(max, `Máximo ${max} caracteres.`).optional()
  );
}

function emailField() {
  return z.preprocess(
    (value) => (typeof value === "string" ? sanitizeInput(value).toLowerCase() : ""),
    z.string().email("Indica un email válido.")
  );
}

function requiredPrivacyConsent(
  message = "Debes aceptar la Política de Privacidad para continuar."
) {
  return z.preprocess(
    (value) => {
      if (typeof value !== "string") {
        return false;
      }

      const normalized = sanitizeInput(value).toLowerCase();
      return ["accepted", "on", "true", "1", "yes"].includes(normalized);
    },
    z.literal(true, {
      errorMap: () => ({
        message
      })
    })
  );
}

export const contactSchema = z.object({
  name: requiredText(2, "Indica tu nombre.", 120),
  email: emailField(),
  phone: optionalText(40),
  subject: requiredText(4, "Añade un asunto claro.", 160),
  message: requiredText(20, "Cuéntanos algo más sobre el proyecto.", 5000),
  privacyConsent: requiredPrivacyConsent()
});

export const quoteSchema = z.object({
  name: requiredText(2, "Indica tu nombre.", 120),
  email: emailField(),
  phone: optionalText(40),
  company: optionalText(160),
  projectType: requiredText(3, "Describe el tipo de proyecto.", 160),
  budgetRange: requiredText(3, "Indica un rango de presupuesto orientativo.", 120),
  timeline: optionalText(160),
  objectives: requiredText(
    30,
    "Cuéntanos algo más sobre el objetivo, el alcance o el resultado que buscas.",
    5000
  ),
  references: optionalText(5000),
  serviceId: optionalText(120),
  privacyConsent: requiredPrivacyConsent()
});

export const bookingSchema = z.object({
  name: requiredText(2, "Indica tu nombre.", 120),
  email: emailField(),
  company: optionalText(160),
  notes: optionalText(5000),
  timezone: requiredText(2, "Indica tu zona horaria.", 80),
  startsAt: z.preprocess(
    (value) => (typeof value === "string" ? sanitizeInput(value) : ""),
    z.string().datetime("Elige una franja válida.")
  ),
  privacyConsent: requiredPrivacyConsent()
});

export const callRequestSchema = z.object({
  name: requiredText(2, "Indica tu nombre.", 120),
  email: emailField(),
  company: optionalText(160),
  timezone: requiredText(2, "Indica tu zona horaria.", 80),
  availability: requiredText(6, "Indica al menos una franja o preferencia horaria.", 3000),
  notes: requiredText(
    20,
    "Cuéntanos algo más sobre el proyecto o la llamada que necesitas.",
    5000
  ),
  privacyConsent: requiredPrivacyConsent()
});

export const lawyerDemoSchema = z.object({
  name: requiredText(2, "Indica tu nombre.", 120),
  email: emailField(),
  company: optionalText(160),
  brief: requiredText(20, "Cuéntanos algo más sobre el asunto o contexto.", 4000),
  privacyConsent: requiredPrivacyConsent()
});

export const eventRegistrationSchema = z.object({
  name: requiredText(2, "Indica tu nombre.", 120),
  email: emailField(),
  company: optionalText(160),
  privacyConsent: requiredPrivacyConsent()
});

export const newsletterLeadSchema = z.object({
  email: emailField(),
  privacyConsent: requiredPrivacyConsent()
});

export const contractSchema = z.object({
  name: requiredText(2, "Indica el nombre del contacto.", 120),
  email: emailField(),
  phone: optionalText(40),
  companyName: requiredText(2, "Indica el nombre comercial o empresa.", 160),
  companyLegalName: optionalText(180),
  vatNumber: optionalText(80),
  billingAddress: requiredText(10, "Indica la direccion de facturacion.", 400),
  projectName: requiredText(3, "Indica el nombre del proyecto.", 180),
  serviceType: requiredText(3, "Describe el servicio contratado.", 180),
  recurringPlan: optionalText(160),
  projectBrief: requiredText(30, "Resume brevemente alcance, objetivo o entregables.", 5000),
  privacyConsent: requiredPrivacyConsent()
});

export const loginSchema = z.object({
  email: emailField(),
  password: requiredText(8, "La contraseña no es válida.", 200)
});
