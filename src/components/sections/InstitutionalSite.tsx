"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useEffect, useState } from "react"
import {
  ArrowRight,
  ChevronDown,
  Clock,
  HeartPulse,
  Mail,
  Menu,
  Phone,
} from "lucide-react"
import type { Translations } from "@/lib/translations"
import { accessoryCategories, accessoryLabels, accessoryPaths } from "@/lib/accessory-paths"
import { maintenancePagePath, portablePagePath, shockPagePath } from "@/lib/device-paths"
import { locatorLabels, locatorPaths } from "@/lib/locator-paths"
import { Button } from "@/components/ui/button"
import { HomeBrandStrip } from "@/components/sections/HomeBrandStrip"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ShimmerButton } from "@/components/premium/shimmer-button"

const BelowFoldSections = dynamic(() => import("./InstitutionalBelowFold"), {
  loading: () => <div className="h-32 bg-[#F8F9FC]" />,
})

interface InstitutionalSiteProps {
  t: Translations
  currentLocaleHref?: string
}

export default function InstitutionalSite({ t }: InstitutionalSiteProps) {
  return (
    <div className="min-h-screen bg-white text-[#1A1D23]">
      <Navbar t={t} />
      <main id="main-content">
        <Hero t={t} />
        <HomeBrandStrip locale={t.lang} />
        <BelowFoldSections t={t} />
      </main>
    </div>
  )
}

type NavItem =
  | { type: "link"; href: string; label: string }
  | { type: "dropdown"; label: string; items: { href: string; label: string }[] }

function NavHref({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

export function Navbar({ t, currentLocaleHref = `/${t.lang}/` }: InstitutionalSiteProps) {
  const [scrolled, setScrolled] = useState(false)
  const fr = t.lang === "fr"
  const navItems: NavItem[] = [
    { type: "link", href: t.aboutHref, label: t.navAbout },
    {
      type: "dropdown",
      label: fr ? "Nos produits" : "Produkte",
      items: [
        { href: shockPagePath.DAE[t.lang], label: fr ? "Défibrillateurs automatiques" : "Vollautomatische Defibrillatoren" },
        { href: shockPagePath.DSA[t.lang], label: fr ? "Défibrillateurs semi-automatiques" : "Halbautomatische Defibrillatoren" },
        { href: portablePagePath[t.lang], label: fr ? "Défibrillateurs portables" : "Tragbare Defibrillatoren" },
        ...accessoryCategories.map((key) => ({ href: accessoryPaths[key][t.lang], label: accessoryLabels[key][t.lang] })),
      ],
    },
    {
      type: "dropdown",
      label: t.navOffers,
      items: [
        { href: t.pricingHref, label: t.navPrices },
        { href: t.rentalHref, label: t.navRental },
        { href: maintenancePagePath[t.lang], label: t.lang === "fr" ? "Maintenance" : "Wartung" },
      ],
    },
    {
      type: "dropdown",
      label: t.navSolutions,
      items: [
        { href: t.enterpriseHref, label: t.navEnterprise },
        { href: t.particulierHref, label: t.navParticulier },
        { href: t.associationHref, label: t.navAssociation },
      ],
    },
    { type: "link", href: locatorPaths[t.lang], label: locatorLabels[t.lang] },
    { type: "link", href: t.contactHref, label: t.navContact },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="hidden border-b border-gray-200 bg-[#F8F9FC] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs text-[#4A5568]">
          <div className="flex items-center gap-5">
            <a className="flex items-center gap-1.5 hover:text-[#0E3A82]" href="tel:+41225180936">
              <Phone size={13} />
              +41 22 518 09 36
            </a>
            <a className="flex items-center gap-1.5 hover:text-[#0E3A82]" href="mailto:contact@cardiopro.ch">
              <Mail size={13} />
              contact@cardiopro.ch
            </a>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {t.hours}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link className="font-semibold text-[#E63946]" href={t.contactHref}>
              {t.quoteOnline}
            </Link>
            <Link className="font-semibold text-[#0E3A82]" href={currentLocaleHref}>
              {t.lang.toUpperCase()}
            </Link>
            <Link className="text-[#4A5568] hover:text-[#0E3A82]" href={t.langAltHref}>
              {t.langAltLabel}
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
        <Link href={`/${t.lang}/`} className="flex items-center gap-2" aria-label={t.logoAriaLabel}>
          <HeartPulse className="h-7 w-7 text-[#E63946]" />
          <span className="font-display text-2xl font-bold text-[#021647]">
            Cardio<span className="text-[#E63946]">Pro</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) =>
            item.type === "link" ? (
              <NavHref
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-[#4A5568] transition-colors hover:bg-[#F8F9FC] hover:text-[#0E3A82]"
              >
                {item.label}
              </NavHref>
            ) : (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-[#4A5568] transition-colors hover:bg-[#F8F9FC] hover:text-[#0E3A82]"
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 min-w-[288px] rounded-xl border border-gray-200 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.items.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="block px-4 py-2 text-sm font-semibold text-[#4A5568] transition-colors hover:bg-[#F8F9FC] hover:text-[#0E3A82]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex">
            <a href="tel:+41225180936">
              <Phone size={14} />
              +41 22 518 09 36
            </a>
          </Button>
          <ShimmerButton asChild size="sm">
            <Link href={t.contactHref}>{t.quoteOnline}</Link>
          </ShimmerButton>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label={t.menuOpenAriaLabel}>
              <Menu size={20} />
            </Button>
          </SheetTrigger>
          <SheetContent className="overflow-y-auto" aria-describedby={undefined}>
            <div className="mb-8 flex items-center gap-2">
              <HeartPulse className="h-6 w-6 text-[#E63946]" />
              <SheetTitle className="font-display text-xl font-bold text-[#021647]">CardioPro</SheetTitle>
            </div>
            <nav className="flex flex-col gap-2">
              {navItems.map((item) =>
                item.type === "link" ? (
                  <SheetClose asChild key={item.href}>
                    <NavHref
                      className="rounded-xl px-4 py-3 font-semibold text-[#1A1D23] hover:bg-[#F8F9FC]"
                      href={item.href}
                    >
                      {item.label}
                    </NavHref>
                  </SheetClose>
                ) : (
                  <div key={item.label} className="space-y-1">
                    <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
                      {item.label}
                    </p>
                    {item.items.map((sub) => (
                      <SheetClose asChild key={sub.href}>
                        <Link
                          className="block rounded-xl px-6 py-3 font-semibold text-[#1A1D23] hover:bg-[#F8F9FC]"
                          href={sub.href}
                        >
                          {sub.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                )
              )}
            </nav>
            <div className="mt-8 flex gap-2">
              <Link className="rounded-full bg-[#F8F9FC] px-4 py-2 font-semibold text-[#0E3A82]" href={currentLocaleHref}>
                {t.lang.toUpperCase()}
              </Link>
              <Link className="rounded-full border border-gray-200 px-4 py-2 font-semibold text-[#4A5568]" href={t.langAltHref}>
                {t.langAltLabel}
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

function Hero({ t }: InstitutionalSiteProps) {
  const photoAlt = t.lang === "fr"
    ? "Défibrillateurs automatiques et semi-automatiques du catalogue CardioPro Suisse"
    : "Vollautomatische und halbautomatische Defibrillatoren aus dem CardioPro-Sortiment"

  return (
    <section
      id="produits"
      className="relative overflow-hidden bg-gradient-to-br from-[#021647] to-[#0E3A82] text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-11 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:py-20">
        <div className="min-w-0">
          <h1 className="max-w-[14ch] text-balance font-display text-[clamp(2.5rem,5.5vw,4.6rem)] font-bold leading-[1.07] tracking-tight">
            {t.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg">
            {t.heroParagraph}
          </p>
          <div id="offres" className="mt-7 flex scroll-mt-24 flex-wrap gap-3">
            <Button asChild size="lg" className="px-5 sm:px-7">
              <Link href={t.pricingHref}>
                {t.heroCta1}<ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="px-5 sm:px-7">
              <Link href={t.rentalHref}>{t.navRental}</Link>
            </Button>
          </div>
          <Link href={t.contactHref} className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80">
            {t.heroCta2}
          </Link>
        </div>

        <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/30 bg-[#eef2f8] p-2 shadow-2xl sm:rounded-[1.6rem] sm:p-3">
          <img
            src="/images/hero-aed-studio-768.webp"
            srcSet="/images/hero-aed-studio-480.webp 480w, /images/hero-aed-studio-768.webp 768w, /images/hero-aed-studio-1024.webp 1024w, /images/hero-aed-studio-1280.webp 1280w"
            sizes="(min-width: 1280px) 562px, (min-width: 1024px) calc(50vw - 78px), (min-width: 640px) calc(100vw - 74px), calc(100vw - 58px)"
            alt={photoAlt}
            width={1536}
            height={1024}
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full rounded-xl sm:rounded-[1.1rem]"
          />
        </figure>
      </div>
    </section>
  )
}
