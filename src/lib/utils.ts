import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatRange(min: number, max: number) {
  return `${formatCurrency(min)} - ${formatCurrency(max)}`;
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium"
  }).format(new Date(date));
}
