import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeSearchText(s: string | null | undefined): string {
  return (s || "")
    .toString()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0640\u0307]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .replace(/ı/g, "i")
    .trim();
}

export function formatCountUnit(lang: string, n: number, unit: string): string {
  if (lang !== "ru") return `${n} ${unit}`;
  const forms: Record<string, [string, string, string]> = {
    университетов: ["университет", "университета", "университетов"],
    специальностей: ["специальность", "специальности", "специальностей"],
  };
  const f = forms[unit];
  if (!f) return `${n} ${unit}`;
  const m = n % 100;
  const k = n % 10;
  const idx = m > 10 && m < 20 ? 2 : k === 1 ? 0 : k >= 2 && k <= 4 ? 1 : 2;
  return `${n} ${f[idx]}`;
}
