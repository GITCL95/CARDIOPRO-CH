import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react"
import AccessoryGrid from "@/components/sections/AccessoryGrid"
import CatalogueQuoteForm from "@/components/sections/CatalogueQuoteForm"
import { Navbar } from "@/components/sections/InstitutionalSite"
import { Footer } from "@/components/sections/InstitutionalBelowFold"
import { HomeBrandStrip } from "@/components/sections/HomeBrandStrip"
import { QuoteButton, QuoteModalProvider } from "@/components/shared/QuoteModal"
import { accessoryContent, accessorySchema } from "@/lib/accessory-catalogue"
import { accessoryCategories, accessoryLabels, accessoryPaths, type AccessoryCategory } from "@/lib/accessory-paths"
import { maintenancePagePath, pricePagePath } from "@/lib/device-paths"
import { translations, type Locale } from "@/lib/translations"

export default function AccessoryCataloguePage({ lang, category }: { lang: Locale; category: AccessoryCategory }) {
  const c = accessoryContent(category, lang)
  const fr = lang === "fr"
  const t = { ...translations[lang], langAltHref: accessoryPaths[category][fr ? "de" : "fr"] }
  const form = {
    lang, canonical: c.canonical,
    formTitle: fr ? "Demandez votre devis" : "Kostenlose Offerte anfragen",
    formSubtitle: fr ? "Prix et disponibilité de la référence choisie." : "Preis und Verfügbarkeit der gewählten Referenz.",
    formName: fr ? "Nom" : "Name",
    formPhone: fr ? "Téléphone" : "Telefon",
    formEmail: fr ? "E-mail" : "E-Mail",
    formSubmit: fr ? "Demander un devis gratuit" : "Kostenlose Offerte anfragen",
    formLegal: fr ? "Vos coordonnées servent à répondre à votre demande." : "Wir verwenden Ihre Angaben zur Beantwortung Ihrer Anfrage.",
    formSubject: (fr ? "Demande de devis CardioPro Suisse — " : "Offertanfrage CardioPro Schweiz — ") + c.crumb,
    formModel: fr ? "Référence souhaitée" : "Gewünschte Referenz",
    formModelAdvice: fr ? "J’ai besoin d’aide pour choisir" : "Ich brauche Beratung",
  }
  const featured = c.featured.map((ref) => c.products.find(({ id }) => id === ref)!)
  const related = [
    ...accessoryCategories.filter((key) => category !== key).map((key) => ({ href: accessoryPaths[key][lang], label: accessoryLabels[key][lang] })),
    { href: pricePagePath[lang], label: fr ? "Prix des défibrillateurs" : "Defibrillator-Preise" },
    { href: maintenancePagePath[lang], label: fr ? "Maintenance des défibrillateurs" : "Defibrillator-Wartung" },
  ]
  return (
    <QuoteModalProvider c={form}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(accessorySchema(c)).replace(/</g, "\\u003c") }} />
      <div className="min-h-screen bg-white text-[#1a1d23]">
        <Navbar t={t} currentLocaleHref={accessoryPaths[category][lang]} />
        <main id="main-content">
          <section className="bg-linear-to-br from-[#021647] to-[#102c60] py-9 text-white sm:py-13 lg:py-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <nav className="mb-6 flex items-center gap-2 text-sm text-white/75" aria-label={fr ? "Fil d’Ariane" : "Brotkrumennavigation"}>
                <Link href={`/${lang}/`} className="hover:underline">{c.breadcrumbHome}</Link>
                <span aria-hidden="true">›</span>
                <span aria-current="page">{c.crumb}</span>
              </nav>
              <div className="grid items-center gap-8 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
                <div className="min-w-0">
                  <h1 className="text-balance font-display text-[clamp(2.1rem,5vw,3.9rem)] font-bold leading-[1.06] tracking-tight">
                    {c.h1}<span className="mt-2 block text-[#ff656c]">{c.highlight}</span>
                  </h1>
                  <p className="mt-5 max-w-[55ch] text-base leading-relaxed text-white/85 sm:text-lg">{c.description}</p>
                  <a href="#catalogue" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/50 px-4 py-2 text-sm font-bold text-white hover:bg-white/10">
                    {fr ? "Voir le catalogue" : "Zum Katalog"}<ArrowDown className="size-4" aria-hidden="true" />
                  </a>
                  <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                    {featured.map((p) => (
                      <div key={p.id} className="aspect-[1.65] overflow-hidden rounded-xl border border-white/15 bg-[#edf2fa] p-2 sm:p-3">
                        <Image src={p.image} alt={p.name[lang]} width={260} height={155} sizes="(max-width: 1023px) 28vw, 190px" loading="eager" className="h-full w-full object-contain mix-blend-multiply" />
                      </div>
                    ))}
                  </div>
                </div>
                <div id="devis" className="min-w-0 scroll-mt-32">
                  <CatalogueQuoteForm c={form} productType={category} options={c.products.map((p) => ({ id: p.id, label: p.name[lang] }))} />
                </div>
              </div>
            </div>
          </section>

          {category === "armoire" ? (
            <div className="border-y border-[#dbe3ee] bg-white py-5">
              <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-9 gap-y-2 px-5 text-base font-bold text-[#184478] sm:text-lg" aria-label={fr ? "Marques du catalogue" : "Marken im Katalog"}>
                {[...new Set(c.products.map((p) => p.brand))].map((brand) => <li key={brand}>{brand}</li>)}
              </ul>
            </div>
          ) : <HomeBrandStrip locale={lang} />}

          <AccessoryGrid c={c} />

          <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8" aria-labelledby="accessory-guide">
            <h2 id="accessory-guide" className="font-display text-3xl font-bold tracking-tight text-[#021647]">{c.guide}</h2>
            <table className="mt-6 w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-2xl border border-[#dbe3ee] text-left text-xs sm:text-sm">
              <thead className="bg-[#021647] text-white">
                <tr>
                  <th scope="col" className="w-[24%] p-2.5 sm:p-4">{fr ? "Type" : "Typ"}</th>
                  <th scope="col" className="w-[32%] p-2.5 sm:p-4">{fr ? "Pour quel besoin ?" : "Für welchen Bedarf?"}</th>
                  <th scope="col" className="p-2.5 sm:p-4">{fr ? "À vérifier" : "Vorab prüfen"}</th>
                </tr>
              </thead>
              <tbody className="text-[#34445f]">
                {c.comparison.map(([title, usage, check]) => (
                  <tr key={title} className="align-top even:bg-[#f1f4f9]">
                    <th scope="row" className="break-words p-2.5 font-bold text-[#021647] sm:p-4">{title}</th>
                    <td className="break-words p-2.5 sm:p-4">{usage}</td>
                    <td className="break-words p-2.5 sm:p-4">{check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section id="faq" className="bg-[#f1f4f9] px-5 py-12 sm:py-16" aria-labelledby="accessory-faq">
            <div className="mx-auto max-w-3xl">
              <h2 id="accessory-faq" className="font-display text-3xl font-bold tracking-tight text-[#021647]">{fr ? "Questions fréquentes" : "Häufige Fragen"}</h2>
              <div className="mt-6 space-y-3">
                {c.faq.map(({ q, a }) => (
                  <details key={q} className="group rounded-xl border border-[#dbe3ee] bg-white">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-semibold text-[#021647]">{q}<ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden="true" /></summary>
                    <p className="px-4 pb-4 text-sm leading-relaxed text-[#4a5568]">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8" aria-labelledby="accessory-related">
            <h2 id="accessory-related" className="font-display text-2xl font-bold text-[#021647]">{fr ? "Compléter votre équipement" : "Ihre Ausstattung ergänzen"}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map(({ href, label }) => (
                <Link key={href} href={href} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#dbe3ee] px-4 py-3 text-sm font-bold text-[#0E3A82] hover:bg-[#f1f4f9]">
                  {label}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>

          <section className="bg-[#021647] px-5 py-12 text-center text-white">
            <h2 className="font-display text-3xl font-bold">{fr ? "Un doute sur la compatibilité ?" : "Fragen zur Kompatibilität?"}</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">{fr ? "Indiquez le modèle de votre défibrillateur et la référence recherchée." : "Nennen Sie uns das Modell Ihres Defibrillators und die gesuchte Referenz."}</p>
            <QuoteButton productName="" productType={category} className="mt-5 min-h-11 rounded-full bg-[#c92536] px-6 py-3 text-sm font-bold text-white hover:bg-[#a71d2b]">{form.formSubmit}</QuoteButton>
          </section>
        </main>
        <Footer t={t} />
      </div>
    </QuoteModalProvider>
  )
}
