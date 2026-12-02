import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, Building2, ChevronDown, HeartPulse, Home, Mountain, Phone } from "lucide-react"
import { Footer } from "@/components/sections/InstitutionalBelowFold"
import { Navbar } from "@/components/sections/InstitutionalSite"
import { QuoteButton, QuoteModalProvider, type QuoteFormContent } from "@/components/shared/QuoteModal"
import { pricePagePath } from "@/lib/device-paths"
import { particulierPagePath, type ParticulierContent } from "@/lib/particulier"
import type { Translations } from "@/lib/translations"

const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-8"
const section = "scroll-mt-24 py-14 md:py-[4.5rem]"
const title = "text-balance font-display text-3xl font-extrabold leading-[1.13] tracking-tight text-[#071b39] sm:text-[2.65rem]"
const body = "text-sm leading-relaxed text-[#41536a] sm:text-base"
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#bd2336] px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#a01b2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bd2336]"
const textLink = "inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#173f77] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173f77]"
const control = "block min-h-12 w-full min-w-0 rounded-xl border border-[#becbdb] bg-[#f9fbfe] px-3.5 py-2.5 text-base font-normal text-[#142a49] focus:border-[#174d89] focus:outline-2 focus:outline-offset-1 focus:outline-[#174d89] sm:text-sm"
const situationIcons = [Home, Mountain, Building2]

export default function ParticulierPage({ t, c }: { t: Translations; c: ParticulierContent }) {
  const { lang, canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject } = c
  const quote: QuoteFormContent = { lang, canonical, formSubtitle, formName, formPhone, formEmail, formSubmit, formLegal, formSubject, formVariant: "callback" }

  return (
    <QuoteModalProvider c={quote}>
      <div className="min-h-screen bg-white text-[#142a49]">
        <Navbar t={{ ...t, langAltHref: particulierPagePath[lang === "fr" ? "de" : "fr"] }} currentLocaleHref={particulierPagePath[lang]} />
        <main id="main-content">
          <Hero c={c} />
          <Models c={c} />
          <Situations c={c} />
          <Offers c={c} />
          <PracticalGuide c={c} />
          <section aria-labelledby="home-aed-faq" className={section + " bg-[#f5f7fc]"}>
            <div className={wrap + " grid items-start gap-7 lg:grid-cols-[.78fr_1.22fr] lg:gap-14"}>
              <h2 id="home-aed-faq" className={title}>{c.faqTitle}</h2>
              <div className="divide-y divide-[#dce5f0] overflow-hidden rounded-2xl border border-[#dce5f0] bg-white">
                {c.faq.map(({ q, a }) => (
                  <details key={q} className="group px-5">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3.5 text-base font-bold [&::-webkit-details-marker]:hidden">
                      {q}<ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className={body + " pb-5 pr-4"}>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
          <section aria-labelledby="home-aed-advice" className="bg-[#0a2449] py-12 text-white md:py-16">
            <div className={wrap + " flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between"}>
              <div>
                <h2 id="home-aed-advice" className="text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{c.finalTitle}</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#e0eaf8]">{c.finalText}</p>
              </div>
              <QuoteButton className={primary + " shrink-0"} productName="" productType="particulier">
                {c.formSubmit}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </QuoteButton>
            </div>
          </section>
        </main>
        <Footer t={{ ...t, footerWhy3: c.footerRent, footerWhy4: c.footerBuy }} />
      </div>
    </QuoteModalProvider>
  )
}

function Hero({ c }: { c: ParticulierContent }) {
  const featured = c.models[0]
  const fr = c.lang === "fr"

  return (
    <section aria-labelledby="home-aed-title" className="overflow-hidden border-b border-[#dfe8f3] bg-[#edf3fb] bg-[radial-gradient(ellipse_at_13%_3%,#fff_0%,transparent_62%)]">
      <div className={wrap + " pb-10 pt-5 md:pb-14 md:pt-7"}>
        <nav aria-label={fr ? "Fil d’Ariane" : "Brotkrumennavigation"} className="flex flex-wrap items-center gap-2 text-sm text-[#465b78]">
          <Link href={"/" + c.lang + "/"} className="hover:underline">{c.breadcrumbHome}</Link>
          <span aria-hidden="true">›</span><span aria-current="page">{c.breadcrumbCurrent}</span>
        </nav>
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[1.12fr_.88fr] lg:gap-12 xl:gap-20">
          <div className="min-w-0">
            <h1 id="home-aed-title" className="max-w-[13ch] text-balance font-display text-[clamp(2.6rem,5.8vw,5.05rem)] font-extrabold leading-[.99] tracking-[-.055em] text-[#071b39]">
              {c.heroTitle}
            </h1>
            <p className="hero-intro mt-5 max-w-xl text-base leading-relaxed text-[#3c526e] sm:text-lg">{c.heroSub}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#modeles" className={primary}>
                {c.heroCatalog}<ArrowDown aria-hidden="true" className="size-4 shrink-0" />
              </a>
              <a href="#conseil" className={textLink}>
                <Phone aria-hidden="true" className="size-4 shrink-0" />{fr ? "Parler à un conseiller" : "Beratung anfragen"}
              </a>
            </div>
            <Link href={featured.href} aria-label={c.heroModel + " · " + featured.model} className="group mt-6 inline-flex min-h-20 max-w-full items-center gap-3 rounded-2xl border border-[#d9e3f0] bg-white py-2 pl-2 pr-4 text-[#071b39] shadow-sm hover:border-[#8da9cd] sm:gap-4">
              <Image src={featured.image} alt={featured.model} width={88} height={64} className="h-16 w-[5.5rem] shrink-0 object-contain" />
              <span className="min-w-0">
                <span className="block text-sm font-extrabold">{featured.model}</span>
                <span className="mt-0.5 block text-xs text-[#465b78]">{featured.priceLabel} · {c.taxLabel}</span>
              </span>
              <ArrowRight aria-hidden="true" className="ml-1 size-4 shrink-0 text-[#173f77] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <AdviceForm c={c} />
        </div>
      </div>
    </section>
  )
}

function AdviceForm({ c }: { c: ParticulierContent }) {
  const fields = [
    { name: "nom", label: c.formName, type: "text", autoComplete: "name", wide: true },
    { name: "telephone", label: c.formPhone, type: "tel", autoComplete: "tel", wide: false },
    { name: "email", label: c.formEmail, type: "email", autoComplete: "email", wide: false },
  ]
  return (
    <div id="conseil" className="scroll-mt-24 min-w-0 rounded-3xl border border-[#dbe4f0] bg-white p-5 shadow-[0_18px_52px_-28px_#183e72a8] sm:p-7">
      <div className="flex items-start gap-3.5">
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#e9f2ff] text-[#174d89]">
          <Phone className="size-[1.15rem]" />
        </span>
        <div>
          <h2 id="home-aed-form" className="font-display text-xl font-extrabold leading-tight text-[#071b39] sm:text-2xl">{c.formTitle}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#465b78]">{c.formSubtitle}</p>
        </div>
      </div>
      <form aria-labelledby="home-aed-form" action="https://formspree.io/f/meendqow" method="POST" className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <input type="hidden" name="_language" value={c.lang} />
        <input type="hidden" name="_subject" value={c.formSubject} />
        <input type="hidden" name="page" value={c.canonical} />
        <input type="hidden" name="type_produit" value="particulier" />
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
        <label className="grid min-w-0 gap-1.5 text-sm font-semibold sm:col-span-2">
          <span>{c.formProject}</span>
          <select name="besoin" defaultValue="" className={control + " truncate"}>
            <option value="">{c.formPlaceholder}</option>
            {c.formOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        {fields.map(({ name, label, type, autoComplete, wide }) => (
          <label key={name} className={"grid min-w-0 gap-1.5 text-sm font-semibold" + (wide ? " sm:col-span-2" : "")}>
            <span>{label} *</span>
            <input required name={name} type={type} autoComplete={autoComplete} className={control} />
          </label>
        ))}
        <button type="submit" className={primary + " mt-1 w-full sm:col-span-2"}>
          {c.formSubmit}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </button>
        <p className="text-center text-xs leading-relaxed text-[#465b78] sm:col-span-2">{c.formLegal}</p>
      </form>
    </div>
  )
}

function Models({ c }: { c: ParticulierContent }) {
  const fr = c.lang === "fr"

  return (
    <section id="modeles" aria-labelledby="home-aed-models" className={section}>
      <div className={wrap}>
        <div className="grid gap-4 lg:grid-cols-[1fr_.85fr] lg:items-end lg:gap-12">
          <h2 id="home-aed-models" className={title}>{c.modelsTitle}</h2>
          <p className={body}>{c.modelsIntro}</p>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3 lg:gap-5">
          {c.models.map((model) => (
            <article key={model.href} className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#dce5f0] bg-white shadow-sm">
              <div className="flex h-48 items-center justify-center border-b border-[#e5ecf5] px-6 py-5 sm:h-52">
                <Image src={model.image} width={288} height={160} alt={model.model} className="h-full w-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="mb-2 text-sm font-semibold text-[#38628c]">{model.label}</p>
                <h3 className="font-display text-xl font-extrabold text-[#071b39]">{model.model}</h3>
                <p className={body + " mt-2"}>{model.use}</p>
                <p className="mb-5 mt-3 text-sm leading-relaxed text-[#43566f]">{model.care}</p>
                <div className="mt-auto border-t border-[#dce5f0] pt-4">
                  <p className="font-display text-2xl font-extrabold tracking-tight text-[#071b39]">{model.priceLabel}</p>
                  <p className="mt-0.5 text-xs text-[#465b78]">{c.taxLabel}</p>
                  <Link href={model.href} aria-label={c.modelLink + " · " + model.model} className={textLink + " mt-1"}>
                    {c.modelLink}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7 rounded-2xl border border-[#dce5f0] bg-[#f7faff] p-4 sm:p-6">
          <h3 id="home-aed-comparatif" className="mb-4 font-display text-lg font-extrabold">{c.compareTitle}</h3>
          <table role="table" aria-labelledby="home-aed-comparatif" className="block w-full text-left text-sm md:table">
            <thead role="rowgroup" className="sr-only bg-[#102d53] text-white md:not-sr-only md:table-header-group">
              <tr role="row">{c.compareColumns.map((column) => <th key={column} scope="col" role="columnheader" className="px-4 py-3 first:rounded-tl-lg last:rounded-tr-lg">{column}</th>)}</tr>
            </thead>
            <tbody role="rowgroup" className="grid gap-2.5 md:table-row-group">
              {c.models.map((model) => (
                <tr key={model.href} role="row" className="grid grid-cols-2 gap-2 rounded-xl bg-white p-3 md:table-row md:p-0 md:even:bg-[#edf3fb]">
                  <th scope="row" role="rowheader" className="col-span-full font-extrabold md:px-4 md:py-3">{model.model}</th>
                  {[model.typeLabel, model.weight, model.warranty + (fr ? " ans" : " Jahre")].map((value, index) => (
                    <td role="cell" key={c.compareColumns[index + 1]} className="first-of-type:col-span-full md:px-4 md:py-3">
                      <span aria-hidden="true" className="block text-xs font-semibold text-[#465b78] md:hidden">{c.compareColumns[index + 1]}</span>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <Link href={pricePagePath[c.lang]} className={textLink + " mt-3"}>{c.allModels}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link>
        </div>
      </div>
    </section>
  )
}

function Situations({ c }: { c: ParticulierContent }) {
  return (
    <section aria-labelledby="home-aed-situations" className={section + " border-y border-[#e6ece8] bg-[#f3f8f5]"}>
      <div className={wrap}>
        <h2 id="home-aed-situations" className={title + " max-w-[25ch]"}>{c.situationsTitle}</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {c.situations.map(({ title: heading, text, action }, index) => {
            const Icon = situationIcons[index]
            return (
              <article key={heading} className="flex flex-col rounded-3xl border border-[#dce9df] bg-white p-5 sm:p-6">
                <span aria-hidden="true" className="mb-4 grid size-11 place-items-center rounded-2xl bg-[#e8f2ea] text-[#2f6350]"><Icon className="size-5" /></span>
                <h3 className="font-display text-lg font-extrabold text-[#071b39]">{heading}</h3>
                <p className={body + " mb-4 mt-2"}>{text}</p>
                <p className="mt-auto rounded-xl bg-[#edf5ef] px-3.5 py-3 text-sm font-semibold leading-relaxed text-[#284b3d]">{action}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Offers({ c }: { c: ParticulierContent }) {
  return (
    <section aria-labelledby="home-aed-offers" className={section}>
      <div className={wrap}>
        <h2 id="home-aed-offers" className={title}>{c.offersTitle}</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {c.offers.map((offer) => (
            <article key={offer.href} className="flex flex-col rounded-3xl border border-[#dce5f0] bg-[#f4f7fb] p-5 sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-[#071b39] sm:text-xl">{offer.title}</h3>
              <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#071b39]">{offer.priceLabel}</p>
              <p className="mt-1 text-sm font-semibold text-[#465b78]">{offer.terms}</p>
              <p className={body + " mb-3 mt-3"}>{offer.text}</p>
              <Link href={offer.href} className={textLink + " mt-auto underline"}>{offer.linkLabel}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PracticalGuide({ c }: { c: ParticulierContent }) {
  return (
    <section aria-labelledby="home-aed-pratique" className={section + " border-t border-[#e2e9f3]"}>
      <div className={wrap + " grid gap-7 lg:grid-cols-[1fr_.83fr] lg:gap-12"}>
        <div>
          <h2 id="home-aed-pratique" className={title}>{c.checklistTitle}</h2>
          <ol className="mt-6 grid gap-4">
            {c.checklist.map(({ title: heading, text }, index) => (
              <li key={heading} className="flex gap-3.5">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e9f1fa] text-sm font-bold text-[#173f77]">{index + 1}</span>
                <div>
                  <h3 className="text-base font-extrabold">{heading}</h3>
                  <p className={body + " mt-1"}>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside aria-labelledby="home-aed-secours" className="self-start rounded-3xl border border-[#e9dfe3] bg-[#fcf2f3] p-5 sm:p-7">
          <HeartPulse aria-hidden="true" className="mb-3 size-7 text-[#ac2235]" />
          <h3 id="home-aed-secours" className="font-display text-xl font-extrabold text-[#071b39]">{c.emergencyTitle}</h3>
          <p className={body + " mt-3"}>{c.emergencyText}</p>
          <a href={c.emergencySource.href} className={textLink + " mt-3 underline"}>{c.emergencySource.label}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></a>
        </aside>
      </div>
    </section>
  )
}
