import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ChevronDown, ExternalLink, ShieldCheck } from "lucide-react"
import { Footer } from "@/components/sections/InstitutionalBelowFold"
import { Navbar } from "@/components/sections/InstitutionalSite"
import { QuoteButton, QuoteModalProvider } from "@/components/shared/QuoteModal"
import { maintenancePagePath } from "@/lib/device-paths"
import { enterprisePagePath, enterpriseUpdated, type EnterpriseContent } from "@/lib/enterprise"
import type { Translations } from "@/lib/translations"

const container = "mx-auto max-w-7xl px-5 sm:px-8"
const contentSection = "scroll-mt-28 py-14 md:py-20"
const sectionTitle = "font-display text-2xl font-bold leading-tight tracking-tight text-[#021647] sm:text-4xl"
const primaryButton = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c42634] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a51e2a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c42634]"
const formControl = "min-h-11 w-full rounded-lg border border-[#bac6d9] bg-white px-3 py-2.5 text-sm text-[#172d54] placeholder:text-[#62728a] focus:border-[#0E3A82] focus:outline-2 focus:outline-offset-1 focus:outline-[#0E3A82]"

export default function EnterprisePage({ t, c }: { t: Translations; c: EnterpriseContent }) {
  const other = c.lang === "fr" ? "de" : "fr"
  const { lang, canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject } = c
  const quote = { lang, canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject }

  return (
    <QuoteModalProvider c={quote}>
      <div className="min-h-screen bg-white text-[#172d54]">
        <Navbar t={{ ...t, langAltHref: enterprisePagePath[other] }} currentLocaleHref={enterprisePagePath[c.lang]} />
        <main id="main-content">
          <Hero c={c} />
          <LegalSection c={c} />
          <Offers c={c} />
          <Sites c={c} />
          <Checklist c={c} />
          <Faq c={c} />
          <section className="bg-[#021647] py-14 text-center text-white md:py-16" aria-labelledby="enterprise-quote-title">
            <div className={container}>
              <h2 id="enterprise-quote-title" className="font-display text-2xl font-bold sm:text-4xl">{c.finalTitle}</h2>
              <QuoteButton productName="" productType="entreprise" className={`${primaryButton} mt-6`}>
                {c.formTitle}<ArrowRight className="size-4" aria-hidden="true" />
              </QuoteButton>
            </div>
          </section>
        </main>
        <Footer t={t} />
      </div>
    </QuoteModalProvider>
  )
}

function Hero({ c }: { c: EnterpriseContent }) {
  const fr = c.lang === "fr"
  const shortcuts = [
    { href: "#obligation", label: fr ? "Obligation en entreprise" : "Pflicht im Betrieb" },
    { href: "#offres", label: c.offersTitle },
    { href: "#sites", label: fr ? "Choisir par type de site" : "Nach Standort auswählen" },
  ]

  return (
    <section className="bg-[#021647] text-white" aria-labelledby="enterprise-title">
      <div className={`${container} pb-10 pt-7 md:pb-14 md:pt-10`}>
        <nav aria-label={fr ? "Fil d’Ariane" : "Brotkrumennavigation"} className="flex flex-wrap items-center gap-2 text-sm text-[#c5d1e8]">
          <Link className="hover:underline" href={`/${c.lang}/`}>{c.breadcrumbHome}</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{c.heroTitle}</span>
        </nav>
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[1fr_0.84fr] lg:gap-16">
          <div>
            <h1 id="enterprise-title" className="max-w-xl font-display text-[clamp(2.35rem,5.2vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight">
              {c.heroTitle}
            </h1>
            <p className="hero-intro mt-5 max-w-xl text-base leading-relaxed text-[#dae4f4] sm:text-xl">{c.heroSub}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
              <a href="#obligation" className="inline-flex items-center gap-2 underline decoration-[#a6b5d1] underline-offset-4 hover:text-[#ffd1d5]">
                {shortcuts[0].label}<ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a href="#devis" className="inline-flex items-center gap-2 underline decoration-[#a6b5d1] underline-offset-4 hover:text-[#ffd1d5]">
                {c.formTitle}<ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <HeroForm c={c} />
        </div>
        <nav aria-label={fr ? "Dans cette page" : "Auf dieser Seite"} className="mt-8 grid grid-cols-1 gap-1 border-t border-[#344b73] pt-4 sm:grid-cols-3 sm:gap-3">
          {shortcuts.map(({ href, label }) => (
            <a key={href} href={href} className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-[#344b73] px-3 py-2 text-sm font-semibold text-[#eef4ff] hover:bg-[#192e56]">
              {label}<ArrowDown className="size-4 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function HeroForm({ c }: { c: EnterpriseContent }) {
  const fields = [
    { name: "nom", title: c.formName, type: "text", autoComplete: "name" },
    { name: "entreprise", title: c.formCompany, type: "text", autoComplete: "organization" },
    { name: "telephone", title: c.formPhone, type: "tel", autoComplete: "tel" },
    { name: "email", title: c.formEmail, type: "email", autoComplete: "email" },
  ]
  return (
    <div id="devis" className="scroll-mt-28 rounded-2xl bg-white p-5 text-[#172d54] shadow-xl sm:p-7">
      <p className="font-display text-xl font-bold">{c.formTitle}</p>
      <p className="mt-1 text-sm text-[#465b77]">{c.formSubtitle}</p>
      <form action="https://formspree.io/f/meendqow" method="POST" className="mt-5 grid gap-3 sm:grid-cols-2" aria-label={c.formTitle}>
        <input type="hidden" name="_language" value={c.lang} />
        <input type="hidden" name="_subject" value={c.formSubject} />
        <input type="hidden" name="page" value={c.canonical} />
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
        {fields.map((field) => (
          <label key={field.name} className="space-y-1 text-sm font-semibold">
            <span>{field.title} *</span>
            <input required name={field.name} type={field.type} autoComplete={field.autoComplete} className={formControl} />
          </label>
        ))}
        <label className="space-y-1 text-sm font-semibold sm:col-span-2">
          <span>{c.formNeed}</span>
          <select name="besoin" defaultValue="" className={formControl}>
            <option value="">{c.lang === "fr" ? "Sélectionner si votre besoin est défini" : "Bei bekanntem Bedarf auswählen"}</option>
            {c.formChoices.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
          </select>
        </label>
        <button type="submit" className={`${primaryButton} mt-1 w-full sm:col-span-2`}>
          {c.formSubmit}<ArrowRight className="size-4" aria-hidden="true" />
        </button>
        <p className="text-center text-xs text-[#465b77] sm:col-span-2">{c.formLegal}</p>
      </form>
    </div>
  )
}

function LegalSection({ c }: { c: EnterpriseContent }) {
  const fr = c.lang === "fr"
  const legalSource = [c.sources[0], c.sources[2], c.sources[1]]
  return (
    <section id="obligation" className={`${contentSection} bg-[#edf2fa]`} aria-labelledby="legal-title">
      <div className={container}>
        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
          <div className="rounded-2xl border border-[#c9d6ea] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-[#344e76]">
              <ShieldCheck className="size-5" aria-hidden="true" />
              <time dateTime={enterpriseUpdated}>{fr ? "Sources vérifiées le 2 décembre 2026" : "Quellen geprüft am 2. Dezember 2026"}</time>
            </div>
            <h2 id="legal-title" className={`${sectionTitle} mt-4`}>{c.legalTitle}</h2>
            <p className="mt-4 leading-relaxed text-[#33496a]">{c.legalAnswer}</p>
            <a className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0E3A82] underline underline-offset-4" href={c.sources[5].href}>
              {c.sources[5].label}<ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-3">
            {c.duties.map((duty, i) => (
              <article key={duty.title} className="rounded-xl border border-[#c9d6ea] bg-[#f9fbff] p-5">
                <h3 className="font-display text-base font-bold text-[#021647]">{duty.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#33496a]">{duty.text}</p>
                <a href={legalSource[i].href} className="mt-2 inline-block text-xs font-semibold text-[#0E3A82] underline underline-offset-2">{legalSource[i].label}</a>
              </article>
            ))}
          </div>
        </div>
        <h3 className="mt-9 font-display text-xl font-bold text-[#021647] sm:text-2xl">{fr ? "Ce qui change en 2026 et 2027" : "Änderungen 2026 und 2027"}</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {c.timeline.map((row) => (
            <article key={row.date} className="flex flex-col rounded-xl border border-[#c9d6ea] bg-white p-5">
              <p className="text-sm font-bold text-[#a51e2a]">{row.date}</p>
              <h4 className="mt-2 font-display text-base font-bold text-[#021647]">{row.title}</h4>
              <p className="mb-3 mt-2 text-sm leading-relaxed text-[#33496a]">{row.text}</p>
              <a href={row.source.href} className="mt-auto text-xs font-semibold text-[#0E3A82] underline underline-offset-2">{row.source.label}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Offers({ c }: { c: EnterpriseContent }) {
  return (
    <section id="offres" className={contentSection} aria-labelledby="enterprise-offers-title">
      <div className={container}>
        <h2 id="enterprise-offers-title" className={sectionTitle}>{c.offersTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {c.offers.map((offer) => (
            <article key={offer.title} className="flex flex-col rounded-2xl border border-[#c9d6ea] bg-[#f8faff] p-6 sm:p-8">
              <h3 className="font-display text-base font-bold text-[#344e76]">{offer.title}</h3>
              <p className="mt-2 font-display text-2xl font-extrabold text-[#021647] sm:text-3xl">{offer.price}</p>
              <p className="mt-2 text-sm font-semibold text-[#33496a]">{offer.terms}</p>
              <p className="mb-5 mt-3 max-w-lg text-sm leading-relaxed text-[#33496a]">{offer.usage}</p>
              <Link href={offer.href} className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#6d84a7] bg-white px-4 py-2 text-sm font-bold text-[#0E3A82] hover:bg-[#eaf1ff]">
                {offer.label}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <Link href={maintenancePagePath[c.lang]} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0e3a82] underline underline-offset-4">
          {c.lang === "fr" ? "Prévoir la maintenance de votre défibrillateur" : "Wartung Ihres Defibrillators planen"}
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

function Sites({ c }: { c: EnterpriseContent }) {
  return (
    <section id="sites" className={`${contentSection} bg-[#f2f5fb]`} aria-labelledby="enterprise-sites-title">
      <div className={container}>
        <h2 id="enterprise-sites-title" className={sectionTitle}>{c.sitesTitle}</h2>
        <div className="mt-6 overflow-hidden rounded-xl border border-[#c9d6ea] bg-white">
          <div tabIndex={0} role="region" aria-labelledby="enterprise-sites-title" className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E3A82]">
            <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
              <thead className="bg-[#021647] text-white"><tr>{c.siteColumns.map((label) => <th scope="col" key={label} className="px-4 py-3 font-bold sm:px-5">{label}</th>)}</tr></thead>
              <tbody>
                {c.sites.map(([site, criteria, equipment]) => (
                  <tr key={site} className="border-t border-[#d5e0ef] align-top odd:bg-[#fafcff]">
                    <th scope="row" className="w-1/5 px-4 py-4 font-semibold text-[#021647] sm:px-5">{site}</th>
                    <td className="w-2/5 px-4 py-4 leading-relaxed text-[#33496a] sm:px-5">{criteria}</td>
                    <td className="w-2/5 px-4 py-4 leading-relaxed text-[#33496a] sm:px-5">{equipment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <h3 className="mt-9 font-display text-xl font-bold text-[#021647] sm:text-2xl">{c.productsTitle}</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {c.products.map((product) => (
            <article key={product.href} className="flex flex-col rounded-xl border border-[#c9d6ea] bg-white p-5">
              <div className="mb-3 flex h-28 items-center justify-center">
                <Image src={product.image} alt={product.label} width={200} height={120} className="h-full w-52 object-contain" />
              </div>
              <p className="text-xs font-bold text-[#344e76]">{product.context}</p>
              <h4 className="mt-2 font-display text-lg font-bold text-[#021647]">{product.label}</h4>
              <p className="mb-3 mt-2 text-sm leading-relaxed text-[#33496a]">{product.detail}</p>
              <Link href={product.href} className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0E3A82] underline underline-offset-4">
                {c.lang === "fr" ? "Voir la fiche produit" : "Produktdetails ansehen"}
                <span className="sr-only"> {product.label}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Checklist({ c }: { c: EnterpriseContent }) {
  return (
    <section className={contentSection} aria-labelledby="enterprise-checklist-title">
      <div className={container}>
        <h2 id="enterprise-checklist-title" className={sectionTitle}>{c.checklistTitle}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {c.checklist.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-[#c9d6ea] p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e8effb] text-sm font-bold text-[#021647]" aria-hidden="true">{i + 1}</span>
                <h3 className="font-display text-base font-bold text-[#021647]">{step.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#33496a]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Faq({ c }: { c: EnterpriseContent }) {
  return (
    <section id="faq" className={`${contentSection} bg-[#f2f5fb]`} aria-labelledby="enterprise-faq-title">
      <div className={container}>
        <h2 id="enterprise-faq-title" className={sectionTitle}>{c.faqTitle}</h2>
        <div className="mt-6 max-w-4xl divide-y divide-[#c9d6ea] overflow-hidden rounded-xl border border-[#c9d6ea] bg-white">
          {c.faq.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-semibold text-[#021647] hover:bg-[#edf2fa] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E3A82] [&::-webkit-details-marker]:hidden">
                {q}<ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-4 text-sm leading-relaxed text-[#33496a]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
