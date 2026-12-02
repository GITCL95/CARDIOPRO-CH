import type { Locale } from "@/lib/translations"

export const swissHost = "https://www.cardiopro.ch"
export const pricePagePath = {
  fr: "/fr/defibrillateur-prix/",
  de: "/de/defibrillator-kaufen/",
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
