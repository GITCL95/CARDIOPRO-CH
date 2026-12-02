import type { Locale } from "@/lib/translations"

export const rentalMonthlyChf = {
  60: 45,
  48: 49,
  24: 59,
  12: 79,
  6: 99,
  3: 129,
  2: 159,
  1: 199,
} as const

export type RentalMonths = keyof typeof rentalMonthlyChf

export const rentalMaintenance = {
  fr: "Hors maintenance",
  de: "Ohne Wartung",
}

export const rentalStartingPrice = {
  fr: `dès ${rentalMonthlyChf[60]} CHF HT/mois sur 60 mois, hors maintenance`,
  de: `ab CHF ${rentalMonthlyChf[60]} pro Monat bei 60 Monaten, exkl. MwSt., ohne Wartung`,
}

export function rentalDurationLabel(months: number, lang: Locale) {
  return `${months} ${lang === "fr" ? "mois" : months === 1 ? "Monat" : "Monate"}`
}
