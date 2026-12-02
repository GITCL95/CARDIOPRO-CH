import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ChevronDown, ExternalLink, HeartPulse, MapPin, ShieldCheck, Wallet } from "lucide-react"
import { Footer } from "@/components/sections/InstitutionalBelowFold"
import { Navbar } from "@/components/sections/InstitutionalSite"
import { QuoteButton, QuoteModalProvider } from "@/components/shared/QuoteModal"
import { associationPagePath, type AssociationContent } from "@/lib/association"
import type { Translations } from "@/lib/translations"

const container = "mx-auto max-w-7xl px-5 sm:px-8"
const section = "scroll-mt-24 py-14 md:py-20"
const title = "max-w-[26ch] font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#021647] sm:text-[2.6rem]"
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c42634] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a51e2a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c42634]"
const field = "block min-h-12 w-full rounded-lg border border-[#b7c4d7] bg-[#f9fbff] px-3 py-2.5 text-base text-[#152849] focus:border-[#0e3a82] focus:outline-2 focus:outline-offset-1 focus:outline-[#0e3a82] sm:text-sm"
const badges = {
  blue: "bg-[#eaf1fb] text-[#214a7d]",
  green: "bg-[#e5f3ea] text-[#235a40]",
  amber: "bg-[#fff0d5] text-[#754708]",
}

export default function AssociationPage({ t, c }: { t: Translations; c: AssociationContent }) {
  const fr = c.lang === "fr"
  const { lang, canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject } = c
  const quote = { lang, canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject }

  return (
    <QuoteModalProvider c={quote}>
      <div className="min-h-screen bg-white text-[#1a2f4d]">
        <Navbar t={{ ...t, langAltHref: associationPagePath[fr ? "de" : "fr"] }} currentLocaleHref={associationPagePath[c.lang]} />
        <main id="main-content">
          <Hero c={c} />
          <section id="obligation" aria-labelledby="club-obligation" className={section}>
            <div className={container}>
              <div className="grid gap-5 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-12">
                <div>
                  <p className="mb-3 text-sm font-semibold text-[#4c5f78]">{c.reviewed}</p>
                  <h2 id="club-obligation" className={title}>{c.rules.title}</h2>
                </div>
                <div className="flex gap-3 rounded-2xl border border-[#dce7f5] bg-[#eef4fc] p-5 sm:p-6">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#234e86]" aria-hidden="true" />
                  <p className="text-base leading-relaxed text-[#1e3557]">{c.legalAnswer}</p>
                </div>
              </div>
              <GuideTable guide={c.rules} labelledBy="club-obligation" />
              <div className="mt-8 rounded-3xl bg-[#08224b] px-5 py-7 text-white sm:px-8 sm:py-8">
                <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{c.updatesTitle}</h3>
                <div className="mt-5 grid gap-3 lg:grid-cols-3">
                  {c.updates.map(({ date, title, text, sources }) => (
                    <article key={title} className="rounded-xl border border-[#526684] bg-[#f0f5ff]/5 p-5">
                      <p className="text-sm font-bold text-[#ffc0bd]">{date}</p>
                      <h4 className="mt-2 text-lg font-bold leading-snug">{title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#e1eaf7]">{text}</p>
                      <div className="mt-3">
                        {sources.map((source) => <Reference key={source.href} source={source} inverse />)}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section id="aides" aria-labelledby="club-funding" className={section + " border-y border-[#e0eae7] bg-[#f1f7f5]"}>
            <div className={container}>
              <Wallet className="mb-4 size-7 text-[#346b54]" aria-hidden="true" />
              <h2 id="club-funding" className={title}>{c.funding.title}</h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374e53]">{c.fundingIntro}</p>
              <GuideTable guide={c.funding} labelledBy="club-funding" funding />
            </div>
          </section>
          <section id="equipement" aria-labelledby="club-equipment" className={section}>
            <div className={container}>
              <MapPin className="mb-4 size-7 text-[#234e86]" aria-hidden="true" />
              <h2 id="club-equipment" className={title}>{c.sites.title}</h2>
              <GuideTable guide={c.sites} labelledBy="club-equipment" />
              <h3 className="mt-10 font-display text-2xl font-bold text-[#021647]">{c.productsTitle}</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {c.products.map((product) => (
                  <article key={product.href} className="flex flex-col overflow-hidden rounded-2xl border border-[#dbe4f1] bg-white shadow-sm">
                    <div className="flex h-44 items-center justify-center border-b border-[#e5ecf6] bg-white px-5 py-4">
                      <Image src={product.image} width={280} height={144} alt={product.label} className="h-full w-full object-contain" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h4 className="font-display text-xl font-bold text-[#021647]">{product.label}</h4>
                      <p className="mb-4 mt-2 text-sm leading-relaxed text-[#43566f]">{product.text}</p>
                      <Link href={product.href} aria-label={c.productLink + " · " + product.label} className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#173e76] hover:underline">
                        {c.productLink}<ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section id="offres" aria-labelledby="club-offers" className={section + " bg-[#f1f5fc]"}>
            <div className={container}>
              <h2 id="club-offers" className={title}>{c.offersTitle}</h2>
              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {c.offers.map((offer) => (
                  <article key={offer.href} className="flex flex-col rounded-2xl border border-[#d6e1f0] bg-white p-5 shadow-sm sm:p-7">
                    <h3 className="font-display text-xl font-bold text-[#021647]">{offer.title}</h3>
                    <p className="mt-4 font-display text-[clamp(1.4rem,2.8vw,2.1rem)] font-extrabold leading-tight text-[#021647]">{offer.price}</p>
                    <p className="mt-1 text-sm font-semibold text-[#475b76]">{offer.terms}</p>
                    <p className="mb-5 mt-4 text-sm leading-relaxed text-[#43566f]">{offer.text}</p>
                    <Link href={offer.href} className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#173e76] hover:underline">
                      {offer.linkLabel}<ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section aria-labelledby="club-checklist" className={section}>
            <div className={container}>
              <h2 id="club-checklist" className={title}>{c.checklistTitle}</h2>
              <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {c.checklist.map(({ title, text }, index) => (
                  <li key={title} className="rounded-2xl border border-[#dbe4f1] p-5">
                    <span aria-hidden="true" className="mb-4 grid size-9 place-items-center rounded-full bg-[#08224b] text-sm font-bold text-white">{index + 1}</span>
                    <h3 className="font-display text-base font-bold text-[#021647]">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#43566f]">{text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-12 grid gap-6 border-t border-[#dae4f2] pt-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
                <h2 className={title}>{c.faqTitle}</h2>
                <div className="divide-y divide-[#dae4f2] rounded-2xl border border-[#dae4f2] bg-[#f8faff]">
                  {c.faq.map(({ q, a }) => (
                    <details key={q} className="group px-4 sm:px-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-sm font-bold text-[#021647] [&::-webkit-details-marker]:hidden">
                        {q}<ChevronDown className="size-5 shrink-0 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="pb-4 text-sm leading-relaxed text-[#43566f]">{a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section aria-labelledby="club-quote" className="bg-[#08224b] py-14 text-white md:py-16">
            <div className={container + " flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between"}>
              <div>
                <h2 id="club-quote" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{c.finalTitle}</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#e1eaf7]">{c.finalText}</p>
              </div>
              <QuoteButton productName="" productType="association" className={primary + " shrink-0"}>
                {c.formSubmit}<ArrowRight className="size-4" aria-hidden="true" />
              </QuoteButton>
            </div>
          </section>
        </main>
        <Footer t={t} />
      </div>
    </QuoteModalProvider>
  )
}

function Hero({ c }: { c: AssociationContent }) {
  const fr = c.lang === "fr"
  const shortcuts = ["#obligation", "#aides", "#offres"]

  return (
    <section className="bg-[#031638] bg-[radial-gradient(ellipse_at_78%_20%,#173d6f_0%,transparent_60%)] text-white" aria-labelledby="club-title">
      <div className={container + " pb-9 pt-7 md:pb-12 md:pt-9"}>
        <nav aria-label={fr ? "Fil d’Ariane" : "Brotkrumennavigation"} className="flex flex-wrap items-center gap-2 text-sm text-[#cfdaed]">
          <Link className="hover:underline" href={"/" + c.lang + "/"}>{c.breadcrumbHome}</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{c.breadcrumbCurrent}</span>
        </nav>
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[1fr_0.83fr] lg:gap-16">
          <div>
            <h1 id="club-title" className="max-w-[17ch] text-balance font-display text-[clamp(2.25rem,5vw,4.2rem)] font-extrabold leading-[1.04] tracking-tight">{c.heroTitle}</h1>
            <p className="hero-intro mt-5 max-w-lg text-base leading-relaxed text-[#dce7f8] sm:text-lg">{c.heroSub}</p>
            <a href="#devis" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-[#7186a6] underline-offset-4 hover:text-[#ffd1d5]">
              {c.formTitle}<ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <HeroForm c={c} />
        </div>
        <nav aria-label={fr ? "Dans cette page" : "Auf dieser Seite"} className="mt-8 grid gap-2 border-t border-[#516584] pt-5 sm:grid-cols-3">
          {c.shortcuts.map((label, index) => (
            <a key={label} href={shortcuts[index]} className="flex min-h-12 items-center justify-between gap-2 rounded-lg border border-[#526684] bg-white/5 px-4 py-2 text-sm font-bold text-[#eff5ff] hover:bg-white/15">
              {label}<ArrowDown className="size-4 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function HeroForm({ c }: { c: AssociationContent }) {
  const fields = [
    { name: "nom", label: c.formName, type: "text", autoComplete: "name" },
    { name: "entreprise", label: c.formCompany, type: "text", autoComplete: "organization" },
    { name: "telephone", label: c.formPhone, type: "tel", autoComplete: "tel" },
    { name: "email", label: c.formEmail, type: "email", autoComplete: "email" },
  ]
  return (
    <div id="devis" className="scroll-mt-24 rounded-2xl bg-white p-5 text-[#152849] shadow-xl sm:p-7">
      <div className="flex items-start gap-3">
        <div aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf3fc] text-[#173e76]">
          <HeartPulse className="size-5" />
        </div>
        <div>
          <p className="font-display text-lg font-extrabold leading-tight sm:text-xl">{c.formTitle}</p>
          <p className="mt-1 text-sm leading-snug text-[#465b77]">{c.formSubtitle}</p>
        </div>
      </div>
      <form action="https://formspree.io/f/meendqow" method="POST" aria-label={c.formTitle} className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <input type="hidden" name="_language" value={c.lang} />
        <input type="hidden" name="_subject" value={c.formSubject} />
        <input type="hidden" name="page" value={c.canonical} />
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
        {fields.map(({ name, label, type, autoComplete }) => (
          <label key={name} className="grid gap-1.5 text-sm font-semibold">
            <span>{label} *</span>
            <input required name={name} type={type} autoComplete={autoComplete} className={field} />
          </label>
        ))}
        <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
          <span>{c.formNeed}</span>
          <select name="besoin" defaultValue="" className={field}>
            <option value="">{c.formPlaceholder}</option>
            {c.formChoices.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
          </select>
        </label>
        <button type="submit" className={primary + " mt-1 w-full sm:col-span-2"}>
          {c.formSubmit}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </button>
        <p className="text-center text-xs text-[#465b77] sm:col-span-2">{c.formLegal}</p>
      </form>
    </div>
  )
}

function Reference({ source, inverse = false }: { source: { href: string; label: string }; inverse?: boolean }) {
  return (
    <a href={source.href} className={"inline-flex items-center gap-1.5 text-xs font-bold underline decoration-current underline-offset-4 " + (inverse ? "text-[#dceaff] hover:text-white" : "text-[#244d85] hover:text-[#0a2b5a]")}>
      {source.label}<ExternalLink className="size-3 shrink-0" aria-hidden="true" />
    </a>
  )
}

function GuideTable({ guide, labelledBy, funding = false }: { guide: AssociationContent["rules"]; labelledBy: string; funding?: boolean }) {
  const head = funding ? "bg-[#174737]" : "bg-[#08224b]"
  const alt = funding ? "md:even:bg-[#f0f7f3]" : "md:even:bg-[#f4f7fc]"
  const stackedLabel = "mb-1 block text-xs font-bold text-[#47627f] md:hidden"

  return (
    <div className="mt-6 rounded-2xl md:overflow-hidden md:border md:border-[#dbe4f1]">
      <table role="table" aria-labelledby={labelledBy} className="block w-full border-separate border-spacing-0 text-left text-sm md:table">
        <thead role="rowgroup" className={"sr-only text-white md:not-sr-only md:table-header-group " + head}>
          <tr role="row">
            {guide.columns.map((column) => <th key={column} role="columnheader" scope="col" className="px-5 py-4 font-bold first:w-[23%]">{column}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className="grid gap-3 md:table-row-group">
          {guide.rows.map(({ label, detail, action, source, badge }) => (
            <tr key={label} role="row" className={"grid gap-3 rounded-xl border border-[#dbe4f1] bg-white p-4 md:table-row md:border-0 md:p-0 [&_td]:md:border-b [&_td]:md:border-[#dbe4f1] [&_th]:md:border-b [&_th]:md:border-[#dbe4f1] last:[&_td]:md:border-b-0 last:[&_th]:md:border-b-0 " + alt}>
              <th role="rowheader" scope="row" className="block align-top text-base font-bold text-[#021647] md:table-cell md:px-5 md:py-4 md:text-sm">
                {label}
                {badge && <span className={"mt-1.5 block w-fit rounded-full px-2.5 py-1 text-xs font-bold " + badges[badge.tone]}>{badge.label}</span>}
              </th>
              <td role="cell" className="block align-top leading-relaxed md:table-cell md:px-5 md:py-4">
                <span aria-hidden="true" className={stackedLabel}>{guide.columns[1]}</span>
                {detail}
                {source && <div className="mt-1.5"><Reference source={source} /></div>}
              </td>
              <td role="cell" className="block align-top leading-relaxed md:table-cell md:px-5 md:py-4">
                <span aria-hidden="true" className={stackedLabel}>{guide.columns[2]}</span>
                {action}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
