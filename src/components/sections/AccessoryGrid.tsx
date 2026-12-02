"use client"

import { useState } from "react"
import Image from "next/image"
import { Search } from "lucide-react"
import { QuoteButton } from "@/components/shared/QuoteModal"
import { featureLabels, groupLabels, type AccessoryContent } from "@/lib/accessory-catalogue"

const filterStyle = "mt-1.5 min-h-11 w-full min-w-0 rounded-lg border border-[#c8d3e3] bg-white px-3 py-2 text-sm text-[#021647] focus-visible:outline-2 focus-visible:outline-[#0E3A82]"

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
}

export default function AccessoryGrid({ c }: { c: AccessoryContent }) {
  const [search, setSearch] = useState("")
  const [brand, setBrand] = useState("")
  const [group, setGroup] = useState("")
  const [feature, setFeature] = useState("")
  const { lang, products, category } = c
  const fr = lang === "fr"
  const brands = [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b, lang))
  const groups = [...new Set(products.map((p) => p.group))]
  const features = [...new Set(products.flatMap((p) => p.features ?? []))]
  const terms = normalize(search).trim().split(/\s+/)
  const filtered = products.filter((p) => {
    const haystack = normalize([p.name[lang], p.brand, p.id, p.compatibility?.[lang]].join(" "))
    return (!brand || p.brand === brand)
      && (!group || p.group === group)
      && (!feature || p.features?.includes(feature))
      && terms.every((term) => haystack.includes(term))
  })

  function reset() {
    setSearch("")
    setBrand("")
    setGroup("")
    setFeature("")
  }

  return (
    <section id="catalogue" className="scroll-mt-32 bg-[#f1f4f9] py-12 sm:py-16" aria-labelledby="catalogue-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <h2 id="catalogue-title" className="font-display text-3xl font-bold tracking-tight text-[#021647] sm:text-4xl">
          {fr ? `Comparer les ${products.length} références` : `${products.length} Referenzen vergleichen`}
        </h2>
        <p className="mt-2 text-sm text-[#4a5568]">
          {fr ? "Le devis confirme le prix et la disponibilité de la référence choisie." : "Die Offerte bestätigt den Preis und die Verfügbarkeit der gewählten Referenz."}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 rounded-2xl border border-[#dbe3ee] bg-white p-4 sm:grid-cols-4 sm:gap-4">
          <label className="col-span-2 min-w-0 text-sm font-semibold text-[#021647]">
            {fr ? "Rechercher un modèle ou une référence" : "Modell oder Referenz suchen"}
            <span className="relative block">
              <Search className="pointer-events-none absolute bottom-3.5 left-3 size-4 text-[#4a5568]" aria-hidden="true" />
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={fr ? "Modèle, marque ou référence…" : "Modell, Marke oder Referenz…"} className={filterStyle + " pl-9"} />
            </span>
          </label>
          <label className="min-w-0 text-sm font-semibold text-[#021647]">
            {fr ? "Marque" : "Marke"}
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className={filterStyle}>
              <option value="">{fr ? "Toutes les marques" : "Alle Marken"}</option>
              {brands.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold text-[#021647]">
            {fr ? "Type" : "Typ"}
            <select value={group} onChange={(e) => setGroup(e.target.value)} className={filterStyle}>
              <option value="">{fr ? "Tous les types" : "Alle Typen"}</option>
              {groups.map((g) => <option key={g} value={g}>{groupLabels[g][lang]}</option>)}
            </select>
          </label>
          {features.length > 0 && (
            <label className="col-span-2 min-w-0 text-sm font-semibold text-[#021647]">
              {fr ? "Fonction" : "Funktion"}
              <select value={feature} onChange={(e) => setFeature(e.target.value)} className={filterStyle}>
                <option value="">{fr ? "Toutes les fonctions" : "Alle Funktionen"}</option>
                {features.map((f) => <option key={f} value={f}>{featureLabels[f][lang]}</option>)}
              </select>
            </label>
          )}
        </div>
        <div className="my-4 flex min-h-6 flex-wrap items-center justify-between gap-2 text-sm text-[#4a5568]">
          <p role="status">{fr ? `${filtered.length} sur ${products.length} références` : `${filtered.length} von ${products.length} Referenzen`}</p>
          {(search || brand || group || feature) && <button type="button" onClick={reset} className="font-bold text-[#0E3A82] underline underline-offset-4">{fr ? "Réinitialiser les filtres" : "Filter zurücksetzen"}</button>}
        </div>
        {filtered.length === 0 && <p className="rounded-xl bg-white p-6 text-[#021647]">{fr ? "Aucune référence ne correspond à ces filtres." : "Keine Referenz entspricht diesen Filtern."}</p>}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <article id={`reference-${p.id}`} key={p.id} className="flex min-w-0 scroll-mt-32 flex-col rounded-2xl border border-[#dbe3ee] bg-white p-4 sm:p-5">
              <div className="flex aspect-[2/1] items-center justify-center rounded-xl bg-[#f7f9fc] p-3">
                <Image src={p.image} alt={p.name[lang]} width={360} height={180} className="h-full w-full object-contain mix-blend-multiply" sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 85vw" loading="lazy" />
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#4a5568]">
                <span>{p.brand}</span>
                <span className="rounded-full bg-[#e9eff8] px-2.5 py-1 text-[#0E3A82]">{groupLabels[p.group][lang]}</span>
              </p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#021647]">{p.name[lang]}</h3>
              {p.compatibility && <p className="mt-2 text-sm leading-relaxed text-[#4a5568]"><span className="font-semibold">{fr ? "Compatible avec" : "Kompatibel mit"}</span> {p.compatibility[lang]}</p>}
              {p.features && (
                <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={fr ? "Fonctions" : "Funktionen"}>
                  {p.features.map((f) => <li key={f} className="rounded bg-[#f1f4f9] px-2 py-1 text-xs text-[#0E3A82]">{featureLabels[f][lang]}</li>)}
                </ul>
              )}
              <div className="mt-auto pt-5">
                <QuoteButton productName={p.name[lang]} productType={category} productId={p.id} className="min-h-11 w-full rounded-full bg-[#c92536] px-4 py-2 text-sm font-bold text-white hover:bg-[#a71d2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#021647]">
                  {fr ? "Demander un devis" : "Offerte anfragen"}
                </QuoteButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
