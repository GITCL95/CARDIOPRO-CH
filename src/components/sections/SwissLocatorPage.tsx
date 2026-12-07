import type { Metadata } from "next"
import LocatorPage from "@/components/aed-locator/LocatorPage"
import { locatorCopy } from "@/components/aed-locator/locator-copy"
import { Navbar } from "@/components/sections/InstitutionalSite"
import Footer from "@/components/shared/Footer"
import { swissHost } from "@/lib/device-paths"
import { locatorPaths } from "@/lib/locator-paths"
import { translations, type Locale } from "@/lib/translations"

const alternate = { fr: "de", de: "fr" } as const
const languages = {
  "fr-CH": swissHost + locatorPaths.fr,
  "de-CH": swissHost + locatorPaths.de,
  "x-default": swissHost + locatorPaths.fr,
}

export function locatorMetadata(language: Locale): Metadata {
  const copy = locatorCopy("ch", language)
  const url = swissHost + locatorPaths[language]
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical: url, languages },
    openGraph: { type: "website", title: copy.title, description: copy.description, url, locale: `${language}_CH` },
  }
}

export default function SwissLocatorPage({ language }: { language: Locale }) {
  const home = `/${language}/`
  const t = { ...translations[language], langAltHref: locatorPaths[alternate[language]] }
  return (
    <>
      <Navbar t={t} currentLocaleHref={locatorPaths[language]} />
      <main id="main-content"><LocatorPage country="ch" language={language} home={home} /></main>
      <Footer t={t} homeAnchors={home} />
    </>
  )
}
