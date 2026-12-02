import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ChevronDown, ClipboardCheck, ExternalLink, ShieldCheck, Wrench } from "lucide-react"
import { Footer } from "@/components/sections/InstitutionalBelowFold"
import { Navbar } from "@/components/sections/InstitutionalSite"
import { QuoteButton, QuoteModalProvider } from "@/components/shared/QuoteModal"
import { maintenancePagePath } from "@/lib/device-paths"
import { buildMaintenanceJsonLd, maintenanceContent, maintenanceModels } from "@/lib/maintenance"
import { translations, type Locale } from "@/lib/translations"

type Content = (typeof maintenanceContent)[Locale]

const container = "mx-auto max-w-7xl px-5 sm:px-8"
const section = "scroll-mt-24 py-14 md:py-20"
const heading = "text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-[#071d40] sm:text-4xl"
const body = "text-sm leading-relaxed text-[#405574] sm:text-base"
const action = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#bc2336] px-5 py-3 text-center text-sm font-bold text-white hover:bg-[#a01d2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bc2336]"
const field = "min-h-11 w-full min-w-0 rounded-lg border border-[#b9c7db] bg-[#f8fbff] px-3 py-2.5 text-base font-normal text-[#122b51] focus:border-[#0e4786] focus:outline-2 focus:outline-offset-1 focus:outline-[#0e4786] sm:text-sm"

export default function MaintenancePage({ lang }: { lang: Locale }) {
  const c = maintenanceContent[lang]
  const t = translations[lang]
  const fr = lang === "fr"
  const { canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject } = c
  const quote = { lang, canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject }

  return (
    <QuoteModalProvider c={quote}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildMaintenanceJsonLd(c)) }} />
      <div className="min-h-screen bg-white text-[#122b51]">
        <Navbar t={{ ...t, langAltHref: maintenancePagePath[fr ? "de" : "fr"] }} currentLocaleHref={maintenancePagePath[lang]} />
        <main id="main-content">
          <Hero c={c} />
          <section id="interventions" aria-labelledby="maintenance-service" className={section}>
            <div className={container}>
              <h2 id="maintenance-service" className={heading}>{c.serviceTitle}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {c.services.map(({ title, text }, index) => {
                  const Icon = [ClipboardCheck, Wrench, ShieldCheck][index]
                  return (
                    <article key={title} className="rounded-2xl border border-[#dce6f3] bg-white p-5 shadow-sm sm:p-6">
                      <span aria-hidden="true" className="mb-4 grid size-11 place-items-center rounded-xl bg-[#edf3fc] text-[#194c88]"><Icon className="size-5" /></span>
                      <h3 className="font-display text-lg font-extrabold text-[#071d40]">{title}</h3>
                      <p className={body + " mt-2"}>{text}</p>
                    </article>
                  )
                })}
              </div>
              <p className={"mt-5 rounded-xl bg-[#eef4fb] px-5 py-4 " + body}>{c.rentalNote}</p>
            </div>
          </section>
          <section id="controles" aria-labelledby="maintenance-checklist" className={section + " border-y border-[#dce6f3] bg-[#f2f6fc]"}>
            <div className={container}>
              <h2 id="maintenance-checklist" className={heading}>{c.checkTitle}</h2>
              <p className={body + " mt-3 max-w-3xl"}>{c.checkIntro}</p>
              <CheckTable c={c} />
            </div>
          </section>
          <section aria-labelledby="maintenance-models" className={section}>
            <div className={container}>
              <h2 id="maintenance-models" className={heading}>{c.brandsTitle}</h2>
              <p className={body + " mt-3 max-w-3xl"}>{c.brandsIntro}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {maintenanceModels(lang).map((model) => (
                  <Link key={model.href} href={model.href} className="group overflow-hidden rounded-2xl border border-[#dce6f3] bg-white hover:border-[#7e9ac3]">
                    <div className="flex h-28 items-center justify-center px-3 py-3 sm:h-36">
                      <Image src={model.image} width={184} height={112} alt={model.label} className="h-full w-full object-contain" />
                    </div>
                    <div className="border-t border-[#dce6f3] px-3 py-3 sm:px-4">
                      <p className="text-xs font-bold text-[#405574]">{model.brand}</p>
                      <div className="mt-1 flex items-start justify-between gap-1">
                        <p className="text-sm font-extrabold leading-snug text-[#071d40] group-hover:underline">{model.label}</p>
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-[#194c88]" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
          <section id="regles" aria-labelledby="maintenance-rules" className="scroll-mt-24 bg-[#0b284f] py-12 text-white md:py-16">
            <div className={container + " grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12"}>
              <div>
                <h2 id="maintenance-rules" className="text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{c.legalTitle}</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#e4eefb] sm:text-base">{c.legalText}</p>
              </div>
              <div className="rounded-2xl border border-[#547196] bg-white/[0.06] p-5 sm:p-6">
                <p className="text-sm leading-relaxed text-[#eff5ff]">{c.legalUpdate}</p>
                <ul className="mt-4 space-y-2">
                  {c.sources.map(({ label, href }) => (
                    <li key={href}>
                      <a href={href} className="inline-flex min-h-8 items-center gap-2 text-sm font-bold text-[#e1efff] underline underline-offset-4 hover:text-white">
                        {label}<ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
          <section aria-labelledby="maintenance-prepare" className={section}>
            <div className={container}>
              <h2 id="maintenance-prepare" className={heading}>{c.prepareTitle}</h2>
              <ol className="mt-6 grid gap-4 md:grid-cols-3">
                {c.prepare.map(({ title, text }, index) => (
                  <li key={title} className="rounded-2xl border border-[#dce6f3] p-5">
                    <span aria-hidden="true" className="mb-3 grid size-9 place-items-center rounded-full bg-[#102f5b] text-sm font-bold text-white">{index + 1}</span>
                    <h3 className="font-display text-base font-extrabold text-[#071d40]">{title}</h3>
                    <p className={body + " mt-2"}>{text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-12 grid items-start gap-6 border-t border-[#dce6f3] pt-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
                <h2 className={heading}>{c.faqTitle}</h2>
                <div className="divide-y divide-[#dce6f3] rounded-2xl border border-[#dce6f3] bg-[#f8faff]">
                  {c.faq.map(({ q, a }) => (
                    <details key={q} className="group px-4 sm:px-5">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
                        {q}<ChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180" />
                      </summary>
                      <p className={body + " pb-4"}>{a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section aria-labelledby="maintenance-final" className="border-t border-[#dce6f3] bg-[#edf4fc] py-12 md:py-16">
            <div className={container}>
              <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <h2 id="maintenance-final" className={heading}>{c.finalTitle}</h2>
                  <p className={body + " mt-2 max-w-2xl"}>{c.finalText}</p>
                </div>
                <QuoteButton productName="" productType="maintenance" className={action + " shrink-0"}>
                  {c.formSubmit}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </QuoteButton>
              </div>
              <nav aria-label={fr ? "Offres liées" : "Weitere Angebote"} className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#cddbee] pt-4">
                {c.related.map(({ href, label }) => (
                  <Link key={href} href={href} className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#163f76] hover:underline">
                    {label}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                ))}
              </nav>
            </div>
          </section>
        </main>
        <Footer t={t} />
      </div>
    </QuoteModalProvider>
  )
}

function Hero({ c }: { c: Content }) {
  const fr = c.lang === "fr"
  const shortcuts = [
    { href: "#interventions", label: fr ? "Prestations" : "Leistungen" },
    { href: "#controles", label: fr ? "Tableau des contrôles" : "Kontrolltabelle" },
    { href: "#regles", label: fr ? "Cadre suisse" : "Schweizer Vorgaben" },
  ]

  return (
    <section aria-labelledby="maintenance-title" className="bg-[#061b3b] bg-[radial-gradient(ellipse_at_80%_20%,#173d70_0%,transparent_60%)] text-white">
      <div className={container + " pb-8 pt-6 md:pb-11 md:pt-8"}>
        <nav aria-label={fr ? "Fil d’Ariane" : "Brotkrumennavigation"} className="flex items-center gap-2 text-sm text-[#d2e1f4]">
          <Link href={"/" + c.lang + "/"} className="hover:underline">{c.homeLabel}</Link>
          <span aria-hidden="true">›</span><span aria-current="page">{c.breadcrumb}</span>
        </nav>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.07fr_.93fr] lg:gap-14">
          <div>
            <h1 id="maintenance-title" className="max-w-[17ch] text-balance font-display text-[clamp(2.45rem,5.4vw,4.55rem)] font-extrabold leading-[1.03] tracking-tight">{c.heading}</h1>
            <p className="hero-intro mt-5 max-w-xl text-base leading-relaxed text-[#e0eaf8] sm:text-lg">{c.heroText}</p>
            <a href="#devis" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-4 hover:text-[#ffd4d9]">
              {c.formTitle}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </div>
          <QuoteForm c={c} />
        </div>
        <nav aria-label={fr ? "Dans cette page" : "Auf dieser Seite"} className="mt-7 grid gap-2 border-t border-[#526b8d] pt-4 sm:grid-cols-3">
          {shortcuts.map(({ href, label }) => (
            <a key={href} href={href} className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-[#526b8d] bg-white/5 px-3.5 py-2 text-sm font-bold hover:bg-white/10">
              {label}<ArrowDown aria-hidden="true" className="size-4 shrink-0" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function QuoteForm({ c }: { c: Content }) {
  const fields = [
    { name: "nom", label: c.formName, type: "text", auto: "name" },
    { name: "telephone", label: c.formPhone, type: "tel", auto: "tel" },
    { name: "email", label: c.formEmail, type: "email", auto: "email" },
  ]

  return (
    <div id="devis" className="scroll-mt-24 min-w-0 rounded-2xl bg-white p-5 text-[#122b51] shadow-xl sm:p-7">
      <h2 id="maintenance-form" className="font-display text-xl font-extrabold sm:text-2xl">{c.formTitle}</h2>
      <p className="mt-1 text-sm leading-relaxed text-[#405574]">{c.formSubtitle}</p>
      <form aria-labelledby="maintenance-form" method="POST" action="https://formspree.io/f/meendqow" className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <input type="hidden" name="_language" value={c.lang} />
        <input type="hidden" name="_subject" value={c.formSubject} />
        <input type="hidden" name="page" value={c.canonical} />
        <input type="hidden" name="type_produit" value="maintenance" />
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
        {fields.map(({ name, label, type, auto }) => (
          <label key={name} className={"grid min-w-0 gap-1.5 text-sm font-semibold" + (name === "nom" ? " sm:col-span-2" : "")}>
            <span>{label} *</span>
            <input required name={name} type={type} autoComplete={auto} className={field} />
          </label>
        ))}
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold sm:col-span-2">
          <span>{c.formModel}</span>
          <input name="modele" type="text" className={field} />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
          <span>{c.formLocation}</span>
          <input name="lieu" type="text" autoComplete="address-level2" className={field} />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
          <span>{c.formReason}</span>
          <select name="besoin" defaultValue="" className={field + " truncate"}>
            <option value="">{c.formReasonPlaceholder}</option>
            {c.services.map(({ title }) => <option key={title} value={title}>{title}</option>)}
          </select>
        </label>
        <button type="submit" className={action + " mt-1 w-full sm:col-span-2"}>
          {c.formSubmit}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </button>
        <p className="text-center text-xs leading-relaxed text-[#405574] sm:col-span-2">{c.formLegal}</p>
      </form>
    </div>
  )
}

function CheckTable({ c }: { c: Content }) {
  return (
    <div className="mt-6 rounded-2xl md:overflow-hidden md:border md:border-[#d6e2f1]">
      <table role="table" aria-labelledby="maintenance-checklist" className="block w-full border-separate border-spacing-0 text-left text-sm md:table">
        <thead role="rowgroup" className="sr-only bg-[#102f5b] text-white md:not-sr-only md:table-header-group">
          <tr role="row">
            {c.columns.map((label) => <th key={label} role="columnheader" scope="col" className="px-5 py-4 font-bold first:w-[23%]">{label}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className="grid gap-3 md:table-row-group">
          {c.checks.map(({ area, check, response }) => (
            <tr key={area} role="row" className="grid gap-3 rounded-xl border border-[#d6e2f1] bg-white p-4 md:table-row md:border-0 md:p-0 md:even:bg-[#eaf1fb]">
              <th role="rowheader" scope="row" className="align-top text-base font-extrabold text-[#071d40] md:px-5 md:py-4 md:text-sm">{area}</th>
              {[check, response].map((text, index) => (
                <td key={c.columns[index + 1]} role="cell" className="align-top leading-relaxed text-[#263d60] md:px-5 md:py-4">
                  <span aria-hidden="true" className="mb-1 block text-xs font-bold text-[#456184] md:hidden">{c.columns[index + 1]}</span>
                  {text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
