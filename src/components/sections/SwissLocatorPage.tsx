import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import LocatorPage from "@/components/aed-locator/LocatorPage"
import { locatorCopy } from "@/components/aed-locator/locator-copy"
import { pageCopy } from "@/components/aed-locator/locator-page-copy"
import { Navbar } from "@/components/sections/InstitutionalSite"
import Footer from "@/components/shared/Footer"
import { QuoteButton, QuoteModalProvider } from "@/components/shared/QuoteModal"
import { swissHost } from "@/lib/device-paths"
import { locatorPaths } from "@/lib/locator-paths"
import { pricingContent } from "@/lib/pricing"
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
  const { formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal } = pricingContent[language]
  const url = swissHost + locatorPaths[language]
  const formSubject = language === "fr" ? "Devis CardioPro Suisse — Carte des DAE" : "Offerte CardioPro Schweiz — AED-Karte"
  return (
    <QuoteModalProvider c={{ lang: language, canonical: url, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject }}>
      <Navbar t={t} currentLocaleHref={locatorPaths[language]} />
      <main id="main-content">
        <LocatorPage country="ch" language={language} home={home} url={url}
          photo="/images/products/mediana-a16.webp"
          quote={<QuoteButton productName="" className="aed-primary">{pageCopy[language].quote}<ArrowRight size={17} aria-hidden /></QuoteButton>}
        />
      </main>
      <Footer t={t} homeAnchors={home} />
    </QuoteModalProvider>
  )
}
