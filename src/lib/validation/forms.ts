import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Indica tu nombre."),
  email: z.string().email("Email no valido."),
  phone: z.string().optional(),
  subject: z.string().min(4, "Añade un asunto claro."),
  message: z.string().min(20, "Cuéntanos algo más sobre el proyecto.")
});

export const quoteSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  projectType: z.string().min(3),
  budgetRange: z.string().min(3),
  timeline: z.string().optional(),
  objectives: z.string().min(30),
  references: z.string().optional(),
  serviceId: z.string().optional()
});

export const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  notes: z.string().optional(),
  timezone: z.string().min(2),
  startsAt: z.string().datetime()
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});
