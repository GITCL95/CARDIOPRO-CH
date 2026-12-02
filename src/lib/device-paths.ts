import type { Locale } from "@/lib/translations"

export const swissHost = "https://www.cardiopro.ch"
export const pricePagePath = {
  fr: "/fr/defibrillateur-prix/",
  de: "/de/defibrillator-kaufen/",
} as const

export const maintenancePagePath = {
  fr: "/fr/maintenance-defibrillateur/",
  de: "/de/defibrillator-wartung/",
} as const

export type ShockType = "DAE" | "DSA"
export type CatalogueType = ShockType | "portable"

export const portablePagePath = {
  fr: "/fr/defibrillateur-portable/",
  de: "/de/defibrillator-tragbar/",
} as const

export const shockPagePath = {
  DAE: {
    fr: "/fr/defibrillateur-automatique/",
    de: "/de/defibrillator-vollautomatisch/",
  },
  DSA: {
    fr: "/fr/defibrillateur-semi-automatique/",
    de: "/de/defibrillator-halbautomatisch/",
  },
} as const

const nameSlugs: Record<string, string> = {
  "philips-hs1": "philips-heartstart-hs1",
  "philips-frx": "philips-heartstart-frx",
  "mindray-c2": "mindray-beneheart-c2",
  "zoll-aed-plus": "zoll-aed-plus-semi",
  "reanibex-100": "bexen-reanibex-100-auto-connecte",
}

export function deviceSlug(id: string, locale: Locale) {
  let slug = nameSlugs[id] ?? id
  if (locale === "fr") {
    slug = slug.replace(/-semi(?=-|$)/g, "-semi-automatique").replace(/-auto(?=-|$)/g, "-automatique")
    return `defibrillateur-${slug}`
  }
  slug = slug.replace(/-semi(?=-|$)/g, "-halbautomatisch").replace(/-auto(?=-|$)/g, "-vollautomatisch")
    .replace(/-sans-connectivite$/, "-ohne-fernueberwachung")
    .replace(/-connecte?$/, "-vernetzt")
  return `defibrillator-${slug}`
}

export function devicePath(id: string, locale: Locale) {
  return `/${locale}/${deviceSlug(id, locale)}/`
}
