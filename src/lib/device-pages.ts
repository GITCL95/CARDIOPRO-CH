import type { Metadata } from "next"
import { devicePath, deviceSlug, pricePagePath, swissHost } from "@/lib/device-paths"
import { formatChfPrice, pricingContent, type PricingProduct } from "@/lib/pricing"
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/schema"
import type { Locale } from "@/lib/translations"

const documents: Record<string, string> = {
  HeartSine: "https://heartsine.com/wp-content/uploads/2022/06/0519_H032-019-502-0_350P_360P_500P_User_FR_web-1.pdf",
  JOUSING: "https://www.jousingaed.com/data/upload/main/20250710/686f568c06ce2.pdf",
  Bexen: "https://bexen.com/en/cardio-defibrillator/reanibex-100/",
  ZOLL: "https://www.zoll.com/en-en/pages/aedsetup",
  Mediana: "https://medianadefib.co.uk/wp-content/uploads/Mediana_16_OperatorsManual_V1D1.pdf",
  Schiller: "https://www.schiller.ch/schiller_images_pdfs/devices/monitoring_defi_cpr/fred_pa-1-und-trainer/2.500707_2022-01_en_fred-pa-1_fred-pa-1-online_pp_lq.pdf",
  Mindray: "https://www.mindray.com/content/dam/xpace/en/site/mdr-sscp/aed/KF-H-046-022580-00-BeneHeart-C-series-Instructions-for-Use-1.pdf",
  Stryker: "https://www.stryker.com/content/dam/stryker/ems/resources/operating-instructions/3321515-008_lpcr2_operating_instructions_with_cprinsight.pdf",
  Primedic: "https://www.primedic.com/en/heartsave-mypad/",
  Defibtech: "https://www.defibtech.com/products/",
  "AMI Italia": "https://www.amiitalia.com/prodotto/smarty-saver/",
  "Cardiac Science": "https://zollwebstore.com/aed/powerheart-g5-aed",
}

const philips = {
  "philips-hs1": "https://www.documents.philips.com/assets/Instruction%20for%20Use/20210518/601131f636b143229812ad2c002317a0.pdf",
  "philips-frx": "https://www.documents.philips.com/assets/Instruction%20for%20Use/20211215/c84259b3b63747c3b9c5adff01298b01.pdf",
}

export function deviceDocument(product: PricingProduct) {
  return philips[product.id as keyof typeof philips] ?? documents[product.brand]
}

export function getDevice(locale: Locale, slug: string) {
  return pricingContent[locale].products.find(({ id }) => deviceSlug(id, locale) === slug)
}

export function deviceParams(locale: Locale) {
  return pricingContent[locale].products.map(({ id }) => ({ product: deviceSlug(id, locale) }))
}

export function deviceName(product: PricingProduct) {
  if (product.brand === "Schiller" || product.brand === "Bexen") return `${product.brand} ${product.model}`
  return product.model
}

export function devicePriceAnchor(product: PricingProduct, locale: Locale) {
  if (product.price === null) {
    return locale === "fr"
      ? { before: "Pour ", link: "acheter un défibrillateur en Suisse", after: ", comparez les configurations et demandez une offre pour ce modèle." }
      : { before: "Wenn Sie in der Schweiz einen ", link: "Defibrillator kaufen", after: " möchten, vergleichen Sie die Ausführungen und fragen Sie eine Offerte für dieses Modell an." }
  }
  if (product.cost4y === null) {
    return locale === "fr"
      ? { before: "Le comparatif des ", link: "prix de nos défibrillateurs", after: " vous permet de comparer cette référence et les configurations voisines." }
      : { before: "Vergleichen Sie die ", link: "Defibrillator-Preise in der Schweiz", after: " und die erhältlichen Ausführungen dieses Modells." }
  }
  return locale === "fr"
    ? { before: "Consultez le comparatif des ", link: "prix des défibrillateurs", after: " pour comparer le prix d’achat et le coût estimé sur quatre ans de ce modèle." }
    : { before: "Im Vergleich der ", link: "Defibrillator-Preise", after: " finden Sie den Kaufpreis und die geschätzten Kosten über vier Jahre für dieses Modell." }
}

function deviceSummary(product: PricingProduct, locale: Locale) {
  const name = deviceName(product)
  const fr = locale === "fr"
  const heading = `${fr ? "Défibrillateur" : "Defibrillator"} ${name}`
  const compact = heading.replace("semi-automatique", "semi-auto").replace("sans télésurveillance", "autonome")
    .replace("ohne Fernüberwachung", "ohne Fernüberw.")
  const price = product.price === null ? "" : ` · ${formatChfPrice(product.price)} ${fr ? "HT" : "exkl. MwSt."}`
  const description = fr
    ? `${heading}${price}${product.indicativePrice ? " (indicatif)" : ""}. Caractéristiques, garantie et devis pour la Suisse.`
    : `${heading}${price}${product.indicativePrice ? " (Richtpreis)" : ""}. Technische Daten, Garantie und Offerte für die Schweiz.`
  return { heading, title: heading.length <= 65 ? heading : compact, description }
}

export function deviceMetadata(product: PricingProduct, locale: Locale): Metadata {
  const { title, description, heading } = deviceSummary(product, locale)
  const fr = swissHost + devicePath(product.id, "fr")
  const de = swissHost + devicePath(product.id, "de")
  const url = locale === "fr" ? fr : de
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { "fr-CH": fr, "de-CH": de, "x-default": fr } },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_CH" : "de_CH",
      url, title, description,
      images: [{ url: new URL(product.image, swissHost).href, alt: heading }],
    },
  }
}

export function deviceJsonLd(product: PricingProduct, locale: Locale) {
  const { heading, description } = deviceSummary(product, locale)
  const url = swissHost + devicePath(product.id, locale)
  const fr = locale === "fr"
  const links = [
    { name: fr ? "Accueil" : "Startseite", item: `${swissHost}/${locale}/` },
    { name: fr ? "Prix des défibrillateurs" : "Defibrillator-Preise", item: swissHost + pricePagePath[locale] },
    { name: deviceName(product), item: url },
  ]
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: heading, url, description,
        inLanguage: fr ? "fr-CH" : "de-CH",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": `${url}#product` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: heading, url, description,
        sku: product.id,
        image: new URL(product.image, swissHost).href,
        brand: { "@type": "Brand", name: product.brand },
        category: product.typeLabel,
        ...(product.price !== null && !product.indicativePrice ? {
          offers: {
            "@type": "Offer",
            url,
            price: product.price,
            priceCurrency: "CHF",
            priceSpecification: { "@type": "UnitPriceSpecification", price: product.price, priceCurrency: "CHF", valueAddedTaxIncluded: false },
            seller: { "@id": ORGANIZATION_ID },
          },
        } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: links.map((link, i) => ({ "@type": "ListItem", position: i + 1, ...link })),
      },
    ],
  }
}
