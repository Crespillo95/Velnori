import { z } from "zod";

import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { getPublicValidationCopy } from "@/lib/i18n/public-forms";

export function sanitizeInput(value: string) {
  return value.replace(/\u0000/g, "").replace(/\r\n/g, "\n").trim();
}

function requiredText(
  min: number,
  message: string,
  locale: Locale = defaultLocale,
  max = 4000
) {
  const copy = getPublicValidationCopy(locale);

  return z.preprocess(
    (value) => (typeof value === "string" ? sanitizeInput(value) : ""),
    z.string().min(min, message).max(max, copy.maxCharacters(max))
  );
}

function optionalText(locale: Locale = defaultLocale, max = 4000) {
  const copy = getPublicValidationCopy(locale);

  return z.preprocess(
    (value) => {
      if (typeof value !== "string") {
        return undefined;
      }

      const sanitized = sanitizeInput(value);
      return sanitized.length > 0 ? sanitized : undefined;
    },
    z.string().max(max, copy.maxCharacters(max)).optional()
  );
}

function emailField(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.preprocess(
    (value) => (typeof value === "string" ? sanitizeInput(value).toLowerCase() : ""),
    z.string().email(copy.invalidEmail)
  );
}

function requiredPrivacyConsent(
  locale: Locale = defaultLocale,
  message = getPublicValidationCopy(locale).privacyConsent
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

export function getContactSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    name: requiredText(2, copy.name, locale, 120),
    email: emailField(locale),
    phone: optionalText(locale, 40),
    subject: requiredText(4, copy.subject, locale, 160),
    message: requiredText(20, copy.message, locale, 5000),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getQuoteSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    name: requiredText(2, copy.name, locale, 120),
    email: emailField(locale),
    phone: optionalText(locale, 40),
    company: optionalText(locale, 160),
    projectType: requiredText(3, copy.projectType, locale, 160),
    budgetRange: requiredText(3, copy.budgetRange, locale, 120),
    timeline: optionalText(locale, 160),
    objectives: requiredText(30, copy.objectives, locale, 5000),
    references: optionalText(locale, 5000),
    serviceId: optionalText(locale, 120),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getBookingSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    name: requiredText(2, copy.name, locale, 120),
    email: emailField(locale),
    company: optionalText(locale, 160),
    notes: optionalText(locale, 5000),
    timezone: requiredText(2, copy.timezone, locale, 80),
    startsAt: z.preprocess(
      (value) => (typeof value === "string" ? sanitizeInput(value) : ""),
      z.string().datetime(copy.startsAt)
    ),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getCallRequestSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    name: requiredText(2, copy.name, locale, 120),
    email: emailField(locale),
    company: optionalText(locale, 160),
    timezone: requiredText(2, copy.timezone, locale, 80),
    availability: requiredText(6, copy.availability, locale, 3000),
    notes: requiredText(20, copy.notes, locale, 5000),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getLawyerDemoSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    name: requiredText(2, copy.name, locale, 120),
    email: emailField(locale),
    company: optionalText(locale, 160),
    brief: requiredText(20, copy.brief, locale, 4000),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getEventRegistrationSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    name: requiredText(2, copy.name, locale, 120),
    email: emailField(locale),
    company: optionalText(locale, 160),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getNewsletterLeadSchema(locale: Locale = defaultLocale) {
  return z.object({
    email: emailField(locale),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getContractSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    name: requiredText(2, copy.contactName, locale, 120),
    email: emailField(locale),
    phone: optionalText(locale, 40),
    companyName: requiredText(2, copy.companyName, locale, 160),
    companyLegalName: optionalText(locale, 180),
    vatNumber: optionalText(locale, 80),
    billingAddress: requiredText(10, copy.billingAddress, locale, 400),
    projectName: requiredText(3, copy.projectName, locale, 180),
    serviceType: requiredText(3, copy.serviceType, locale, 180),
    recurringPlan: optionalText(locale, 160),
    projectBrief: requiredText(30, copy.projectBrief, locale, 5000),
    privacyConsent: requiredPrivacyConsent(locale)
  });
}

export function getLoginSchema(locale: Locale = defaultLocale) {
  const copy = getPublicValidationCopy(locale);

  return z.object({
    emailOrUsername: z.preprocess(
      (value) => (typeof value === "string" ? sanitizeInput(value).toLowerCase() : ""),
      z.string().min(1, copy.emailOrUsername)
    ),
    password: requiredText(8, copy.password, locale, 200)
  });
}

export const contactSchema = getContactSchema();
export const quoteSchema = getQuoteSchema();
export const bookingSchema = getBookingSchema();
export const callRequestSchema = getCallRequestSchema();
export const lawyerDemoSchema = getLawyerDemoSchema();
export const eventRegistrationSchema = getEventRegistrationSchema();
export const newsletterLeadSchema = getNewsletterLeadSchema();
export const contractSchema = getContractSchema();
export const loginSchema = getLoginSchema();
