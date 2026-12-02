"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Check,
  CreditCard,
  Phone,
  Ruler,
  Scale,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react"
import type { Translations } from "@/lib/translations"
import { devicePath, portablePagePath, pricePagePath, shockPagePath } from "@/lib/device-paths"
import {
  formatChfPrice,
  type PricingContent,
  type PricingProduct,
} from "@/lib/pricing"
import { Navbar } from "@/components/sections/InstitutionalSite"
import { Footer } from "@/components/sections/InstitutionalBelowFold"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import { DevisButton, QuoteButton, QuoteModalProvider } from "@/components/shared/QuoteModal"

type BudgetFilter = "all" | "lt1200" | "1200-1500" | "1500-1800" | "gt1800"
type TypeFilter = "all" | PricingProduct["type"]

interface PricingPageProps {
  t: Translations
  c: PricingContent
}

function formatPrice(value: number) {
  return formatChfPrice(value)
}

function productImageAlt(product: PricingProduct, c: PricingContent) {
  const prefix = c.lang === "fr" ? "Défibrillateur" : "Defibrillator"
  return `${prefix} ${product.model}`
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#E63946]">
      {children}
    </p>
  )
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-150",
        active
          ? "border-[#021647] bg-[#021647] text-white shadow-sm"
          : "border-gray-200 bg-white text-[#4A5568] hover:border-[#021647]/20 hover:text-[#021647]",
      )}
    >
      {children}
    </button>
  )
}

export default function PricingPage({ t, c }: PricingPageProps) {
  const currentPath = c.catalogueType === "portable"
    ? portablePagePath[c.lang]
    : c.catalogueType ? shockPagePath[c.catalogueType][c.lang] : pricePagePath[c.lang]

  return (
    <QuoteModalProvider c={c}>
      <div className="min-h-screen bg-white text-[#1A1D23]">
        <Navbar t={{ ...t, langAltHref: c.langAltHref }} currentLocaleHref={currentPath} />
        <main id="main-content">
          <Hero c={c} />
          <ProductGrid c={c} />
          {c.portableComparison ? <PortableComparison c={c} comparison={c.portableComparison} /> : <ComparisonTable c={c} />}
          <WhyBuy c={c} />
          <ChooseSection c={c} />
          <FaqBlock c={c} />
          <FinalCta c={c} contactHref={t.contactHref} />
        </main>
        <Footer t={t} />
      </div>
    </QuoteModalProvider>
  )
}

function Hero({ c }: { c: PricingContent }) {
  return (
    <section className="relative overflow-hidden bg-[#021647] pt-24 pb-16 text-white md:pt-32 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <nav
              aria-label={c.lang === "fr" ? "Fil d'Ariane" : "Brotkrumen"}
              className="mb-5 flex items-center gap-2 text-xs text-white/60"
            >
              <Link href={`/${c.lang}/`} className="transition-colors hover:text-white">
                {c.breadcrumbHome}
              </Link>
              <span aria-hidden="true">›</span>
              <span className="text-white/70">{c.breadcrumbCurrentShort}</span>
            </nav>

            {c.heroBadge && <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E63946]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E63946]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E63946] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E63946]" />
              </span>
              {c.heroBadge}
            </span>}

            <h1 className="break-words font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {c.heroTitleLine1}
              <br />
              <span className="text-[#E63946]">{c.heroTitleHighlight}</span>
            </h1>

            <p className="hero-intro mt-5 max-w-lg text-lg leading-relaxed text-white/75">{c.heroSub}</p>

            <p className="mt-8 font-display text-2xl font-bold text-white">{c.introTitle}</p>
            {c.catalogueType && (
              <a href="#modeles" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline underline-offset-4">
                {c.lang === "fr" ? "Voir les modèles" : "Modelle ansehen"}
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="lg:pt-4">
            <HeroQuoteForm c={c} />
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroQuoteForm({ c }: { c: PricingContent }) {
  return (
    <div className="rounded-lg border border-white/[0.12] bg-white/[0.07] p-6 backdrop-blur-xl">
      <div className="mb-5">
        <p className="font-display text-xl font-bold text-white">{c.formTitle}</p>
        <p className="mt-1 text-xs text-white/60">{c.formSubtitle}</p>
      </div>
      <form
        action="https://formspree.io/f/meendqow"
        method="POST"
        className="flex flex-col gap-3"
      >
        <input type="hidden" name="_language" value={c.lang} />
        <input type="hidden" name="_subject" value={c.formSubject} />
        <input type="hidden" name="page" value={c.canonical} />
        {c.catalogueType && <input type="hidden" name="type_produit" value={c.catalogueType} />}
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="catalog-quote-name" className="mb-1 block text-xs font-medium text-white/75">
              {c.formName} *
            </label>
            <input
              required
              id="catalog-quote-name"
              type="text"
              name="nom"
              autoComplete="name"
              placeholder={c.lang === "fr" ? "Jean Dupont" : "Max Müller"}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/40 transition-all focus:border-white/50 focus:bg-white/15 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="catalog-quote-phone" className="mb-1 block text-xs font-medium text-white/75">
              {c.formPhone} *
            </label>
            <input
              required
              id="catalog-quote-phone"
              type="tel"
              name="telephone"
              autoComplete="tel"
              placeholder="+41 22 518 09 36"
              className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/40 transition-all focus:border-white/50 focus:bg-white/15 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="catalog-quote-email" className="mb-1 block text-xs font-medium text-white/75">
            {c.formEmail} *
          </label>
          <input
            required
            id="catalog-quote-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder={c.lang === "fr" ? "jean@entreprise.ch" : "max@firma.ch"}
            className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/40 transition-all focus:border-white/50 focus:bg-white/15 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="catalog-quote-model" className="mb-1 block text-xs font-medium text-white/75">{c.formModel}</label>
          <select
            name="modele"
            id="catalog-quote-model"
            className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white transition-all focus:border-white/50 focus:outline-none"
          >
            <option value="" className="bg-white text-[#021647]">
              {c.lang === "fr" ? "Choisir un modèle" : "Modell wählen"}
            </option>
            {c.products.map((p) => (
              <option key={p.id} value={p.id} className="bg-white text-[#021647]">
                {p.model} — {p.price === null ? (c.lang === "fr" ? "Sur devis" : "Auf Anfrage") : `${formatPrice(p.price)} ${c.priceVat}${p.indicativePrice ? (c.lang === "fr" ? " · indicatif" : " · Richtpreis") : ""}`}
              </option>
            ))}
            <option value="conseil" className="bg-white text-[#021647]">
              {c.formModelAdvice}
            </option>
          </select>
        </div>

        <button
          type="submit"
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-[#E63946] py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#E63946]/90"
        >
          {c.formSubmit}
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-center text-xs text-white/60">{c.formLegal}</p>
      </form>
    </div>
  )
}

function CatalogueNavigation({ c }: { c: PricingContent }) {
  const fr = c.lang === "fr"
  const links = [
    { key: undefined, label: fr ? "Tous les défibrillateurs" : "Alle Defibrillatoren", href: pricePagePath[c.lang] },
    { key: "DAE", label: fr ? "Défibrillateurs automatiques" : "Vollautomatische Defibrillatoren", href: shockPagePath.DAE[c.lang] },
    { key: "DSA", label: fr ? "Défibrillateurs semi-automatiques" : "Halbautomatische Defibrillatoren", href: shockPagePath.DSA[c.lang] },
    { key: "portable", label: fr ? "Défibrillateurs portables" : "Tragbare Defibrillatoren", href: portablePagePath[c.lang] },
  ]

  return (
    <nav aria-label={fr ? "Catalogues de défibrillateurs" : "Defibrillator-Kataloge"} className="mb-6 flex flex-wrap gap-2">
      {links.map(({ key, label, href }) => (
        <Link key={href} href={href} aria-current={key === c.catalogueType ? "page" : undefined} className={cn(
          "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-bold",
          key === c.catalogueType ? "border-[#021647] bg-[#021647] text-white" : "border-[#ccd7e6] bg-white text-[#0e3a82] hover:border-[#0e3a82]",
        )}>
          {label}
        </Link>
      ))}
    </nav>
  )
}

function ProductGrid({ c }: { c: PricingContent }) {
  const [type, setType] = useState<TypeFilter>("all")
  const [brand, setBrand] = useState("all")
  const [budget, setBudget] = useState<BudgetFilter>("all")
  const showTypeFilter = !c.catalogueType || c.catalogueType === "portable"

  const brands = useMemo(
    () => Array.from(new Set(c.products.map((p) => p.brand))),
    [c.products],
  )

  const budgetLabels = useMemo(() => {
    if (c.lang === "fr") {
      return {
        all: "Tous budgets",
        lt1200: "< CHF 1 200.–",
        "1200-1500": "CHF 1 200 – 1 500",
        "1500-1800": "CHF 1 500 – 1 800",
        gt1800: "> CHF 1 800",
      }
    }
    return {
      all: "Alle Budgets",
      lt1200: "< CHF 1 200.–",
      "1200-1500": "CHF 1 200 – 1 500",
      "1500-1800": "CHF 1 500 – 1 800",
      gt1800: "> CHF 1 800",
    }
  }, [c.lang])

  const filtered = useMemo(() => {
    return c.products.filter((p) => {
      if (type !== "all" && p.type !== type && (type === "version" || !p.shockOptions?.includes(type))) return false
      if (brand !== "all" && p.brand !== brand) return false
      const price = p.price
      if (price === null) return budget === "all"
      if (budget === "lt1200" && price >= 1200) return false
      if (budget === "1200-1500" && (price < 1200 || price > 1500)) return false
      if (budget === "1500-1800" && (price < 1500 || price > 1800)) return false
      if (budget === "gt1800" && price <= 1800) return false
      return true
    })
  }, [c.products, type, brand, budget])

  return (
    <section id="modeles" className="scroll-mt-24 bg-[#F8F9FC] py-16 lg:py-24" aria-labelledby="grid-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          {!c.catalogueType && <SectionEyebrow>{c.lang === "fr" ? "Nos produits" : "Unsere Produkte"}</SectionEyebrow>}
          <h2
            id="grid-title"
            className="font-display text-3xl font-bold leading-snug text-[#1A1D23] sm:text-4xl"
          >
            {c.gridTitle}
          </h2>
          <p
            className="mx-auto mt-3 max-w-xl text-sm text-[#4A5568]"
            dangerouslySetInnerHTML={{ __html: c.gridSubtitle }}
          />
        </div>

        <CatalogueNavigation c={c} />
        <div className="mb-5 space-y-4 rounded-lg border border-gray-200 bg-white p-5">
          {showTypeFilter && <FilterRow label={c.filterType}>
            <FilterPill active={type === "all"} onClick={() => setType("all")}>
              {c.typeAll}
            </FilterPill>
            <FilterPill active={type === "DAE"} onClick={() => setType("DAE")}>
              {c.lang === "fr" ? "DAE — Automatique" : "AED — Vollautomatisch"}
            </FilterPill>
            <FilterPill active={type === "DSA"} onClick={() => setType("DSA")}>
              {c.lang === "fr" ? "DSA — Semi-auto" : "Halbautomatisch"}
            </FilterPill>
            <FilterPill active={type === "version"} onClick={() => setType("version")}>
              {c.lang === "fr" ? "Selon la version" : "Je nach Ausführung"}
            </FilterPill>
          </FilterRow>}

          {showTypeFilter && <div className="h-px bg-gray-200" />}

          <FilterRow label={c.filterBrand}>
            <FilterPill active={brand === "all"} onClick={() => setBrand("all")}>
              {c.brandAll}
            </FilterPill>
            {brands.map((b) => (
              <FilterPill key={b} active={brand === b} onClick={() => setBrand(b)}>
                {b}
              </FilterPill>
            ))}
          </FilterRow>

          <div className="h-px bg-gray-200" />

          <FilterRow label={c.filterBudget}>
            {(Object.keys(budgetLabels) as BudgetFilter[]).map((key) => (
              <FilterPill key={key} active={budget === key} onClick={() => setBudget(key)}>
                {budgetLabels[key]}
              </FilterPill>
            ))}
          </FilterRow>
        </div>

        <p className="mb-5 text-sm text-[#4A5568]" role="status">
          {filtered.length === 1 ? c.resultsOne : c.resultsMany.replace("{n}", String(filtered.length))}
        </p>

        {filtered.length === 0 ? (
          <p className="text-center text-[#4A5568]">{c.noResults}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} c={c} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-20 shrink-0 text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function ProductCard({ product, c }: { product: PricingProduct; c: PricingContent }) {
  const fr = c.lang === "fr"
  const onQuote = fr ? "Sur devis" : "Auf Anfrage"
  const tagVariant =
    product.tagline.toLowerCase().includes("moins") ||
    product.tagline.toLowerCase().includes("günstig") ||
    product.tagline.toLowerCase().includes("cheaper")
      ? "vital"
      : product.tagline.toLowerCase().includes("premium")
        ? "navy"
        : "muted"

  return (
    <article id={`modele-${product.id}`} className="group flex scroll-mt-32 flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition-all duration-300 hover:shadow-lg">
      <div className="relative flex h-44 items-center justify-center bg-white">
        <Image
          src={product.image}
          alt={productImageAlt(product, c)}
          width={200}
          height={140}
          className="max-h-[140px] max-w-[80%] object-contain"
          unoptimized
        />
        <span
          className={cn(
            "absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-bold text-white",
            tagVariant === "vital" && "bg-[#E63946]",
            tagVariant === "navy" && "bg-[#021647]",
            tagVariant === "muted" && "bg-[#021647]/80",
          )}
        >
          {product.tagline}
        </span>
        <span className="absolute top-3 right-3 rounded-full border border-gray-200 bg-white/90 px-2 py-0.5 text-xs font-semibold text-[#4A5568]">
          {product.type === "version" ? (fr ? "Version" : "Ausführung") : fr ? product.type : product.type === "DSA" ? "Halbauto" : "AED"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight text-[#1A1D23]">
            {product.model}
          </h3>
          <p className="mt-0.5 text-xs text-[#4A5568]">
            {product.typeLabel} · {product.brand}
          </p>
        </div>

        <div className="flex items-end gap-1">
          <span className="font-display text-3xl font-bold text-[#1A1D23]">
            {product.price === null ? onQuote : formatPrice(product.price)}
          </span>
          {product.price !== null && <span className="mb-0.5 text-sm text-[#4A5568]">{c.priceVat}{product.indicativePrice && (fr ? " · indicatif" : " · Richtpreis")}</span>}
        </div>

        {product.portableSize && (
          <dl className="grid grid-cols-[.8fr_1.2fr] gap-2 rounded-xl border border-[#dbe6f2] bg-[#f0f5fb] p-2.5 text-[#173d68]">
            <div>
              <dt className="flex items-center gap-1 text-xs font-semibold"><Scale className="size-3.5" aria-hidden="true" />{fr ? "Poids" : "Gewicht"}</dt>
              <dd className="mt-1 text-sm font-extrabold">{product.portableSize.weight}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs font-semibold"><Ruler className="size-3.5" aria-hidden="true" />{fr ? "Dimensions" : "Abmessungen"}</dt>
              <dd className="mt-1 text-sm font-extrabold">{product.portableSize.dimensions}</dd>
            </div>
          </dl>
        )}
        <p className="border-b border-gray-200 pb-3 text-sm text-[#4A5568]">
          {c.lang === "fr" ? "Garantie" : "Garantie"} {product.warranty}{" "}
          {c.lang === "fr" ? "ans" : "Jahre"} · {product.ip}{product.portableSize ? "" : " · " + product.weight}
        </p>

        <ul className="flex-1 space-y-2">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-[#4A5568]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E63946]" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 pt-2">
          <Link href={devicePath(product.id, c.lang)} className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-[#0E3A82] px-3 py-2 text-center text-sm font-bold text-[#0E3A82] hover:bg-[#F8F9FC]">
            {fr ? "Voir la fiche produit" : "Produktdetails ansehen"}
          </Link>
          <DevisButton
            product={c.catalogueType ? { ...product, type: c.catalogueType } : product}
            className="w-full rounded-full bg-[#E63946] py-2.5 text-center text-sm font-bold text-white transition-all duration-200 hover:bg-[#E63946]/90"
          >
            {c.cardCta}
          </DevisButton>
          <p className="text-center text-xs text-[#4A5568]">
            {c.cardCost4y} :{" "}
            <strong className="text-[#021647]">{product.cost4y === null ? onQuote : `${formatPrice(product.cost4y)} ${c.priceVat}`}</strong>
          </p>
        </div>
      </div>
    </article>
  )
}

function PortableComparison({ c, comparison }: { c: PricingContent; comparison: NonNullable<PricingContent["portableComparison"]> }) {
  return (
    <section aria-labelledby="comparison-title" className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="comparison-title" className="text-center font-display text-3xl font-extrabold tracking-tight text-[#021647] sm:text-4xl">{c.comparisonTitle}</h2>
        <p className="mx-auto mb-7 mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#4a5568]">{c.comparisonNote}</p>
        <div className="rounded-2xl md:overflow-hidden md:border md:border-[#dbe5f1]">
          <table role="table" aria-labelledby="comparison-title" className="block w-full border-separate border-spacing-0 text-left text-sm md:table">
            <thead role="rowgroup" className="sr-only bg-[#102d54] text-white md:not-sr-only md:table-header-group">
              <tr role="row">
                {comparison.columns.map((label) => <th key={label} role="columnheader" scope="col" className="px-4 py-4 font-bold">{label}</th>)}
              </tr>
            </thead>
            <tbody role="rowgroup" className="grid gap-2.5 md:table-row-group">
              {c.products.map((product) => (
                <tr key={product.id} role="row" className="grid grid-cols-2 gap-2 rounded-xl border border-[#dae5f1] bg-white p-3 text-[#213b60] md:table-row md:border-0 md:p-0 md:even:bg-[#eff4fb]">
                  <th scope="row" role="rowheader" className="col-span-2 align-top md:px-4 md:py-4">
                    <Link href={devicePath(product.id, c.lang)} className="font-extrabold text-[#0e3a82] hover:underline">{product.model}</Link>
                  </th>
                  {[
                    product.portableSize?.weight,
                    product.portableSize?.dimensions,
                    product.typeLabel,
                    product.price === null ? (c.lang === "fr" ? "Sur devis" : "Auf Anfrage") : formatPrice(product.price),
                  ].map((value, index) => (
                    <td key={comparison.columns[index + 1]} role="cell" className="align-top md:px-4 md:py-4">
                      <span aria-hidden="true" className="block text-xs font-semibold text-[#4a5568] md:hidden">{comparison.columns[index + 1]}</span>
                      {value}
                      {index === 3 && product.indicativePrice && (
                        <span className="block text-xs">{c.lang === "fr" ? "Tarif indicatif" : "Richtpreis"}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#4a5568]">{c.comparisonFootnote}</p>
        <nav aria-label={comparison.sourcesLabel} className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {comparison.sources.map(({ href, label }) => (
            <a key={href} href={href} className="inline-flex min-h-9 items-center gap-1.5 text-sm font-bold text-[#0e3a82] underline underline-offset-4">
              {label}<ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function ComparisonTable({ c }: { c: PricingContent }) {
  const rows = [...c.products].sort((a, b) => (a.cost4y ?? Infinity) - (b.cost4y ?? Infinity))
  const onQuote = c.lang === "fr" ? "Sur devis" : "Auf Anfrage"
  const col = (key: string) =>
    c.lang === "fr"
      ? {
          model: "Modèle",
          price: "Prix achat HT",
          warranty: "Garantie",
          electrodes: "Électrodes HT",
          battery: "Batterie HT",
          cost4y: "Coût 4 ans HT",
        }[key]
      : {
          model: "Modell",
          price: "Kaufpreis exkl. MwSt.",
          warranty: "Garantie",
          electrodes: "Elektroden",
          battery: "Batterie",
          cost4y: "Kosten 4 Jahre",
        }[key]

  return (
    <section className="bg-white py-16 lg:py-20" aria-labelledby="comparison-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <SectionEyebrow>
            {c.lang === "fr" ? "Transparence totale" : "Volle Transparenz"}
          </SectionEyebrow>
          <h2
            id="comparison-title"
            className="font-display text-3xl font-bold leading-snug text-[#1A1D23] sm:text-4xl"
          >
            {c.comparisonTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#4A5568]">{c.comparisonNote}</p>
        </div>

        <div role="region" aria-labelledby="comparison-title" tabIndex={0} className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="bg-[#021647] text-white">
                <th className="rounded-tl-lg px-4 py-4 text-left text-xs font-semibold uppercase tracking-wide">
                  {col("model")}
                </th>
                <th className="px-3 py-4 text-center text-xs font-semibold">{col("price")}</th>
                <th className="px-3 py-4 text-center text-xs font-semibold">{col("warranty")}</th>
                <th className="px-3 py-4 text-center text-xs font-semibold">{col("electrodes")}</th>
                <th className="px-3 py-4 text-center text-xs font-semibold">{col("battery")}</th>
                <th className="rounded-tr-lg px-3 py-4 text-center text-xs font-semibold">
                  {col("cost4y")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rows.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-[#F8F9FC]">
                  <td className="px-4 py-3.5">
                    <Link href={devicePath(p.id, c.lang)} className="text-sm font-semibold text-[#0E3A82] hover:underline">{p.model}</Link>
                    <span className="block text-xs text-[#4A5568]">{p.brand}</span>
                  </td>
                  <td className="px-3 py-3.5 text-center text-sm text-[#4A5568]">
                    {p.price === null ? onQuote : formatPrice(p.price)}
                    {p.indicativePrice && <span className="block text-xs">{c.lang === "fr" ? "Tarif indicatif" : "Richtpreis"}</span>}
                  </td>
                  <td className="px-3 py-3.5 text-center text-sm text-[#4A5568]">
                    {p.warranty} {c.lang === "fr" ? "ans" : "Jahre"}
                  </td>
                  <td className="px-3 py-3.5 text-center text-sm text-[#4A5568]">
                    {p.electrodesLabel}
                  </td>
                  <td className="px-3 py-3.5 text-center text-sm text-[#4A5568]">
                    {p.batteryLabel}
                  </td>
                  <td className="px-3 py-3.5 text-center text-sm font-bold text-[#021647]">
                    {p.cost4y === null ? onQuote : formatPrice(p.cost4y)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-xs text-[#4A5568]">{c.comparisonFootnote}</p>
      </div>
    </section>
  )
}

function WhyBuy({ c }: { c: PricingContent }) {
  const icons = c.portableComparison ? [Scale, Ruler, ShieldCheck, Users] : [Truck, ShieldCheck, CreditCard, Users]
  return (
    <section className="bg-[#F8F9FC] py-16 lg:py-20" aria-labelledby="why-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <SectionEyebrow>{c.lang === "fr" ? "Pourquoi CardioPro" : "Warum CardioPro"}</SectionEyebrow>
          <h2
            id="why-title"
            className="font-display text-3xl font-bold leading-snug text-[#1A1D23] sm:text-4xl"
          >
            {c.whyTitle}
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.why.map((block, i) => {
            const Icon = icons[i] ?? ShieldCheck
            return (
              <div
                key={block.title}
                className="flex flex-col items-center gap-4 rounded-lg border border-gray-200 bg-white p-6 text-center transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#E63946]/10 text-[#E63946]">
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="mb-2 font-display text-base font-semibold text-[#1A1D23]">
                    {block.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-[#4A5568]"
                    dangerouslySetInnerHTML={{ __html: block.text }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ChooseSection({ c }: { c: PricingContent }) {
  return (
    <section className="bg-white py-16 lg:py-20" aria-labelledby="choose-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <SectionEyebrow>{c.lang === "fr" ? "Guide d'achat" : "Kaufratgeber"}</SectionEyebrow>
          <h2
            id="choose-title"
            className="font-display text-3xl font-bold leading-snug text-[#1A1D23] sm:text-4xl"
          >
            {c.chooseTitle}
          </h2>
        </div>
        <div className={cn("grid sm:grid-cols-2", c.portableComparison ? "gap-6 lg:grid-cols-3" : "gap-8")}>
          {c.choose.map((block) => (
            <div key={block.title} className="rounded-lg border border-gray-200 bg-white p-6">
              <h3 className="mb-3 font-display text-lg font-semibold text-[#1A1D23]">
                {block.title}
              </h3>
              <p
                className="text-sm leading-relaxed text-[#4A5568]"
                dangerouslySetInnerHTML={{ __html: block.text }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqBlock({ c }: { c: PricingContent }) {
  return (
    <section id="faq" className="bg-white py-16 lg:py-20" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2
            id="faq-title"
            className="font-display text-3xl font-bold leading-snug text-[#1A1D23] sm:text-4xl"
          >
            {c.faqTitle}
          </h2>
        </div>
        <Accordion type="single" collapsible className="rounded-lg border border-gray-200 px-2">
          {c.faq.map((item, index) => (
            <AccordionItem key={item.q} value={`faq-${index}`} className="border-gray-200 last:border-0">
              <AccordionTrigger className="px-4 py-5 text-left text-base font-semibold leading-snug text-[#1A1D23] hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent
                forceMount
                className="overflow-hidden px-4 pb-5 text-sm leading-relaxed text-[#4A5568] data-[state=closed]:hidden"
              >
                <div dangerouslySetInnerHTML={{ __html: item.a }} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

function FinalCta({ c, contactHref }: { c: PricingContent; contactHref: string }) {
  const ctaClass = "inline-flex items-center justify-center gap-2 rounded-full bg-[#E63946] px-8 py-4 text-sm font-bold transition-all duration-200 hover:bg-[#E63946]/90"

  return (
    <section className="bg-[#021647] py-16 text-white md:py-20" aria-labelledby="cta-title">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <SectionEyebrow>{c.ctaEyebrow}</SectionEyebrow>
        <h2
          id="cta-title"
          className="font-display text-3xl font-bold leading-snug sm:text-4xl"
        >
          {c.ctaTitleLine1}
          <br className="hidden sm:block" /> {c.ctaTitleLine2}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{c.ctaText}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {c.catalogueType ? (
            <QuoteButton productName="" productType={c.catalogueType} className={ctaClass}>
              {c.ctaButton}<ArrowRight className="size-4" aria-hidden="true" />
            </QuoteButton>
          ) : (
            <a href={contactHref} className={ctaClass}>
              {c.ctaButton}<ArrowRight className="size-4" aria-hidden="true" />
            </a>
          )}
          <a
            href={`tel:${c.ctaPhone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-8 py-4 text-sm font-semibold transition-all duration-200 hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
            {c.ctaPhone}
          </a>
        </div>
      </div>
    </section>
  )
}
