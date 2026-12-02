import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronRight, FileText } from "lucide-react"
import { Footer } from "@/components/sections/InstitutionalBelowFold"
import { Navbar } from "@/components/sections/InstitutionalSite"
import { DevisButton, QuoteModalProvider } from "@/components/shared/QuoteModal"
import { deviceDocument, deviceJsonLd, deviceName, devicePriceAnchor } from "@/lib/device-pages"
import { devicePath, pricePagePath, swissHost } from "@/lib/device-paths"
import { formatChfPrice, pricingContent, type PricingProduct } from "@/lib/pricing"
import { translations, type Locale } from "@/lib/translations"

const copy = {
  fr: {
    prefix: "Défibrillateur", home: "Accueil", breadcrumb: "Fil d’Ariane", pricePage: "Prix des défibrillateurs",
    quote: "Demander un devis", onQuote: "Sur devis", estimated: "Tarif indicatif",
    technical: "Caractéristiques techniques", model: "Modèle", type: "Configuration",
    warranty: "Garantie catalogue", years: "ans", protection: "Indice de protection", weight: "Poids catalogue",
    pads: "Électrodes de remplacement", battery: "Batterie", fourYears: "Coût estimé sur quatre ans",
    before: "Avant de commander", doc: "Documentation du fabricant", variants: "Autres modèles de la gamme",
    conclusion: "Faites préciser la configuration, les consommables fournis et les conditions de livraison dans votre devis.",
  },
  de: {
    prefix: "Defibrillator", home: "Startseite", breadcrumb: "Brotkrumennavigation", pricePage: "Defibrillator-Preise",
    quote: "Offerte anfordern", onQuote: "Auf Anfrage", estimated: "Richtpreis",
    technical: "Technische Daten", model: "Modell", type: "Ausführung",
    warranty: "Kataloggarantie", years: "Jahre", protection: "Schutzart", weight: "Gewicht laut Katalog",
    pads: "Ersatzelektroden", battery: "Batterie", fourYears: "Geschätzte Kosten über vier Jahre",
    before: "Vor der Bestellung", doc: "Herstellerunterlagen", variants: "Weitere Modelle der Produktreihe",
    conclusion: "Lassen Sie die Ausführung, das enthaltene Verbrauchsmaterial und die Lieferbedingungen in Ihrer Offerte bestätigen.",
  },
}

const families = ["heartsine-", "iaed-", "zoll-aed-plus", "zoll-aed-3", "reanibex-100", "philips-", "mindray-", "primedic-mypad", "defibtech-lifeline", "lifepak-cr2"]

const notes: Record<string, Record<Locale, string>> = {
  "heartsine-": {
    fr: "La cartouche Pad-Pak réunit la batterie et les électrodes. La cartouche pédiatrique est une référence distincte.",
    de: "Die Pad-Pak-Kassette enthält Batterie und Elektroden. Die pädiatrische Kassette ist eine separate Ausführung.",
  },
  "iaed-": {
    fr: "La référence exacte sur l’étiquette permet de confirmer le mode de choc et les consommables. Pour la version Pro 4G, le devis précise aussi les services de suivi.",
    de: "Prüfen Sie anhand des Typenschilds den Schockmodus und das passende Verbrauchsmaterial. Bei der Pro-4G-Version nennt die Offerte auch die Fernüberwachungsdienste.",
  },
  "reanibex-100": {
    fr: "Le mode de choc et la connectivité distinguent les quatre références Reanibex 100. La télésurveillance dépend de la configuration connectée et des services choisis.",
    de: "Schockmodus und Konnektivität unterscheiden die vier Reanibex-100-Ausführungen. Die Fernüberwachung hängt vom vernetzten Modell und den gewählten Diensten ab.",
  },
  "philips-": {
    fr: "Les HeartStart HS1 et FRx ont des configurations d’électrodes distinctes. Vérifiez le modèle exact avant toute commande de consommables.",
    de: "HeartStart HS1 und FRx haben unterschiedliche Elektrodenkonfigurationen. Prüfen Sie das genaue Modell, bevor Sie Verbrauchsmaterial bestellen.",
  },
  "lifepak-cr2": {
    fr: "La gamme LIFEPAK CR2 comprend des versions USB et Wi-Fi. Vérifiez à la fois la connectivité et le mode de choc sur le devis.",
    de: "Die LIFEPAK-CR2-Reihe umfasst USB- und WLAN-Versionen. Prüfen Sie in der Offerte sowohl die Konnektivität als auch den Schockmodus.",
  },
}

export function DeviceDetailPage({ product, locale }: { product: PricingProduct; locale: Locale }) {
  const t = copy[locale]
  const c = pricingContent[locale]
  const base = translations[locale]
  const alt = locale === "fr" ? "de" : "fr"
  const path = devicePath(product.id, locale)
  const category = pricePagePath[locale]
  const name = deviceName(product)
  const heading = `${t.prefix} ${name}`
  const anchor = devicePriceAnchor(product, locale)
  const family = families.find((prefix) => product.id.startsWith(prefix))
  const related = family ? c.products.filter(({ id }) => id !== product.id && id.startsWith(family)).slice(0, 4) : []
  const document = deviceDocument(product)
  const source = {
    lang: locale,
    canonical: swissHost + path,
    formSubtitle: c.formSubtitle,
    formName: c.formName,
    formPhone: c.formPhone,
    formEmail: c.formEmail,
    formSubmit: c.formSubmit,
    formLegal: c.formLegal,
    formSubject: c.formSubject,
  }
  const details = [
    [t.model, name],
    [t.type, product.typeLabel],
    [t.warranty, `${product.warranty} ${t.years}`],
    [t.protection, product.ip],
    [t.weight, product.weight],
    [t.pads, product.electrodesLabel],
    [t.battery, product.batteryLabel],
    [t.fourYears, product.cost4y === null ? t.onQuote : `${formatChfPrice(product.cost4y)} ${c.priceVat}`],
  ].filter(([, value]) => value && value !== "—")

  return (
    <QuoteModalProvider c={source}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(deviceJsonLd(product, locale)) }} />
      <Navbar t={{ ...base, langAltHref: devicePath(product.id, alt) }} currentLocaleHref={path} />
      <main id="main-content">
        <section className="border-b border-[#dce5f1] bg-[#f0f3f9]">
          <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pb-14 lg:pb-16 lg:pt-8">
            <nav aria-label={t.breadcrumb} className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[#455b79]">
              <Link href={`/${locale}/`} className="hover:underline">{t.home}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href={category} className="hover:underline">{t.pricePage}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page" className="text-[#021647]">{name}</span>
            </nav>
            <div className="grid items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_auto] lg:gap-y-4">
              <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-[#021647] px-3 py-1.5 text-white">{product.brand}</span>
                  <span className="rounded-full bg-white px-3 py-1.5 text-[#304c78]">{product.typeLabel}</span>
                </div>
                <h1 className="mt-4 break-words font-display text-[clamp(2rem,3.8vw,3.5rem)] font-extrabold leading-[1.07] tracking-tight text-[#021647]">{heading}</h1>
              </div>
              <figure className="overflow-hidden rounded-3xl border border-[#dce4f1] bg-white shadow-[0_15px_35px_-28px_#18385b] lg:col-start-1 lg:row-span-2 lg:row-start-1">
                <div className="relative aspect-[4/3] w-full">
                  <Image src={product.image} alt={heading} fill preload unoptimized sizes="(min-width: 1024px) 540px, 92vw" className="object-contain p-7 sm:p-10 lg:p-14" />
                </div>
              </figure>
              <div className="min-w-0 lg:col-start-2 lg:row-start-2 lg:self-start">
                <ul className="space-y-2 text-base leading-relaxed text-[#334b70]">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex gap-2 before:mt-[0.55rem] before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#E63946] before:content-['']">{feature}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-baseline gap-x-2 border-t border-[#d9e2f0] pt-4 text-[#021647]">
                  <strong className="text-3xl font-extrabold tracking-tight">{product.price === null ? t.onQuote : formatChfPrice(product.price)}</strong>
                  {product.price !== null && <span className="text-sm font-semibold text-[#455b79]">{c.priceVat}{product.indicativePrice && ` · ${t.estimated}`}</span>}
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <DevisButton product={{ ...product, model: name }} className="min-h-12 rounded-full bg-[#E63946] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#c52736]">
                    {t.quote}
                  </DevisButton>
                  <Link href={`${category}#modele-${product.id}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#a7b6ce] bg-white px-5 py-2.5 text-center text-sm font-bold text-[#021647] hover:border-[#021647]">
                    {t.pricePage}<ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:py-16" aria-labelledby="specifications">
          <div className="min-w-0">
            <h2 id="specifications" className="mb-5 font-display text-3xl font-bold text-[#021647]">{t.technical}</h2>
            <dl className="overflow-hidden rounded-2xl border border-[#dce4f0]">
              {details.map(([label, value]) => (
                <div key={label} className="grid gap-0.5 px-4 py-3 odd:bg-[#f1f4f9] sm:grid-cols-[1fr_1.35fr] sm:gap-5 sm:px-5">
                  <dt className="break-words text-sm font-bold text-[#021647]">{label}</dt>
                  <dd className="break-words text-sm leading-relaxed text-[#334969]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="rounded-2xl border border-[#dce4f0] bg-[#f5f7fb] p-6">
            <h2 className="font-display text-xl font-bold text-[#021647]">{t.before}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#334969]">{family && notes[family] ? notes[family][locale] : t.conclusion}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#334969]">
              {anchor.before}<Link href={category} className="font-bold text-[#0E3A82] underline underline-offset-4">{anchor.link}</Link>{anchor.after}
            </p>
            {document && (
              <a className="mt-4 inline-flex items-center gap-2 py-1 text-sm font-bold text-[#0E3A82] underline-offset-4 hover:underline" href={document}>
                <FileText size={16} aria-hidden="true" />{t.doc}
              </a>
            )}
          </aside>
        </section>
        {related.length > 0 && (
          <section className="border-y border-[#dce4f0] bg-[#f1f4f9] py-10 sm:py-14" aria-labelledby="other-devices">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <h2 id="other-devices" className="mb-5 font-display text-2xl font-bold text-[#021647]">{t.variants}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {related.map((other) => (
                  <li key={other.id}>
                    <Link href={devicePath(other.id, locale)} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#dce4f0] bg-white px-4 py-3 text-sm font-bold text-[#021647] hover:border-[#0E3A82]">
                      {deviceName(other)}<ArrowRight className="shrink-0" size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer t={base} />
    </QuoteModalProvider>
  )
}
