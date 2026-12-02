import type { Metadata } from "next"
import { shockPagePath, swissHost, type ShockType } from "@/lib/device-paths"
import { formatChfPrice, pricingContent, type PricingContent } from "@/lib/pricing"
import type { Locale } from "@/lib/translations"

export const shockCatalogueDate = "2026-12-02"

const copy = {
  fr: {
    DAE: {
      keyword: "Défibrillateur automatique",
      plural: "défibrillateurs automatiques",
      version: "Version automatique sur confirmation",
      intro: "Un défibrillateur entièrement automatique délivre le choc sans appui sur un bouton lorsque son analyse l’indique. Comparez les appareils du catalogue, leur garantie et les consommables à prévoir.",
      q: "Comment fonctionne le déclenchement automatique ?",
      a: "L’appareil analyse le rythme cardiaque. S’il indique qu’un choc est nécessaire, il avertit les personnes présentes et le délivre automatiquement. Suivez les consignes de l’appareil.",
      choiceTitle: "Déclenchement automatique du choc",
      choiceText: "L’appareil déclenche le choc lorsqu’il l’indique. Comparez aussi la clarté des messages et les langues de guidage proposées.",
    },
    DSA: {
      keyword: "Défibrillateur semi-automatique",
      plural: "défibrillateurs semi-automatiques",
      version: "Version semi-automatique sur confirmation",
      intro: "Un défibrillateur semi-automatique analyse le rythme cardiaque et indique quand appuyer sur le bouton de choc. Comparez les appareils du catalogue, leur garantie et les consommables à prévoir.",
      q: "Que fait-on avec le bouton de choc d’un semi-automatique ?",
      a: "L’appareil analyse le rythme cardiaque. S’il indique qu’un choc est nécessaire, il demande à l’utilisateur de l’administrer en appuyant sur le bouton prévu. Suivez les messages de l’appareil.",
      choiceTitle: "Déclenchement par bouton",
      choiceText: "Le DSA guide l’utilisateur jusqu’au bouton de choc. Vérifiez que la version livrée et les supports de prise en main correspondent au même modèle.",
    },
  },
  de: {
    DAE: {
      keyword: "Vollautomatischer Defibrillator",
      plural: "vollautomatische Defibrillatoren",
      version: "Vollautomatische Ausführung auf Anfrage",
      intro: "Ein vollautomatischer Defibrillator gibt einen vom Gerät empfohlenen Schock ohne Tastendruck ab. Vergleichen Sie die Modelle, ihre Garantie und das benötigte Verbrauchsmaterial.",
      q: "Wie funktioniert die vollautomatische Schockabgabe?",
      a: "Das Gerät analysiert den Herzrhythmus. Empfiehlt es einen Schock, kündigt es ihn an und gibt ihn automatisch ab. Folgen Sie den Anweisungen des Geräts.",
      choiceTitle: "Vollautomatische Schockabgabe",
      choiceText: "Das Gerät löst den Schock nach seiner Empfehlung aus. Vergleichen Sie auch die Verständlichkeit der Hinweise und die verfügbaren Sprachen.",
    },
    DSA: {
      keyword: "Halbautomatischer Defibrillator",
      plural: "halbautomatische Defibrillatoren",
      version: "Halbautomatische Ausführung auf Anfrage",
      intro: "Ein halbautomatischer Defibrillator analysiert den Herzrhythmus und fordert bei Bedarf zum Drücken der Schocktaste auf. Vergleichen Sie die Modelle, ihre Garantie und das Verbrauchsmaterial.",
      q: "Wann wird die Schocktaste eines halbautomatischen AED gedrückt?",
      a: "Das Gerät analysiert den Herzrhythmus. Empfiehlt es einen Schock, fordert es die anwendende Person auf, die Schocktaste zu drücken. Folgen Sie den Anweisungen des Geräts.",
      choiceTitle: "Schockabgabe per Taste",
      choiceText: "Der AED führt die anwendende Person bis zur Schocktaste. Achten Sie darauf, dass Gerät und Einweisungsunterlagen zur gleichen Ausführung gehören.",
    },
  },
} as const

export function shockCatalogueContent(lang: Locale, mode: ShockType): PricingContent {
  const base = pricingContent[lang]
  const fr = lang === "fr"
  const alt = fr ? "de" : "fr"
  const labels = copy[lang][mode]
  const path = shockPagePath[mode][lang]
  const products = base.products.flatMap((product) => {
    if (product.type === mode) return [product]
    if (!product.shockOptions?.includes(mode)) return []
    return [{ ...product, typeLabel: labels.version, indicativePrice: true }]
  })
  const prices = products.flatMap(({ price }) => price === null ? [] : [price])
  const range = [Math.min(...prices), Math.max(...prices)].map(formatChfPrice)
  const estimates = products.filter(({ cost4y }) => cost4y !== null).length
  const countLabel = products.length + " " + labels.plural
  const metaTitle = labels.keyword + (fr ? " | Comparatif et prix" : " | Modelle und Preise")
  const metaDescription = fr
    ? "Comparez " + countLabel + " du catalogue. Prix en CHF, fiches produits, garanties et devis par modèle."
    : "Vergleichen Sie " + countLabel + ". Preise in CHF, Produktdetails, Garantien und individuelle Offerten."
  const versions = fr
    ? "Lorsque plusieurs versions existent, le prix affiché est indicatif. Le devis confirme le mode de choc, la référence livrée et ses consommables."
    : "Bei Modellen mit mehreren Ausführungen ist der angezeigte Preis ein Richtpreis. Die Offerte bestätigt Schockmodus, Artikel und Verbrauchsmaterial."

  return {
    ...base,
    catalogueType: mode,
    canonical: swissHost + path,
    langAltHref: shockPagePath[mode][alt],
    metaTitle, metaDescription, ogTitle: metaTitle, ogDescription: metaDescription,
    breadcrumbCurrent: labels.keyword,
    breadcrumbCurrentShort: labels.keyword,
    heroBadge: "",
    heroTitleLine1: labels.keyword,
    heroTitleHighlight: fr ? "Modèles et prix" : "Modelle und Preise",
    heroSub: labels.intro,
    introTitle: countLabel,
    formSubject: fr ? "Devis CardioPro Suisse — " + labels.keyword : "Offerte CardioPro Schweiz — " + labels.keyword,
    formSubtitle: fr ? "Choisissez une référence ou demandez conseil." : "Wählen Sie ein Modell oder lassen Sie sich beraten.",
    products,
    gridTitle: fr ? "Nos " + countLabel : countLabel + " im Sortiment",
    gridSubtitle: (fr ? "De " + range[0] + " à " + range[1] + " hors TVA. " : "Von " + range[0] + " bis " + range[1] + " exkl. MwSt. ") + versions,
    whyTitle: fr ? "Ce que votre devis précise" : "Was Ihre Offerte enthält",
    why: fr ? [
      { title: "Référence et mode de choc", text: "La version exacte du défibrillateur est indiquée sur le devis, avec les options demandées." },
      { title: "Garantie selon le modèle", text: "Le devis détaille la durée et les conditions de garantie applicables à l’appareil choisi." },
      { title: "Prix et consommables", text: "Vérifiez le tarif définitif et les électrodes, la batterie et les accessoires fournis avec votre appareil." },
      { title: "Livraison et prise en main", text: "Demandez le délai, les langues de guidage et les prestations disponibles pour votre site." },
    ] : [
      { title: "Artikel und Schockmodus", text: "Die Offerte nennt die genaue Ausführung des Defibrillators und die gewünschten Optionen." },
      { title: "Garantie je nach Modell", text: "Die Offerte nennt Garantiedauer und Garantiebedingungen für das gewählte Modell." },
      { title: "Preis und Verbrauchsmaterial", text: "Prüfen Sie den endgültigen Preis sowie die mitgelieferten Elektroden, die Batterie und das Zubehör." },
      { title: "Lieferung und Einweisung", text: "Fragen Sie nach der Lieferfrist, den verfügbaren Sprachen und den Leistungen für Ihren Standort." },
    ],
    comparisonTitle: fr ? "Prix d’achat et coûts estimés sur 4 ans" : "Kaufpreise und geschätzte Kosten über 4 Jahre",
    comparisonNote: fr
      ? estimates + " estimations de coût en CHF hors TVA pour cette sélection. Les coûts de maintenance et les remplacements après utilisation sont à prévoir séparément."
      : estimates + " Kostenschätzungen in CHF exkl. MwSt. für diese Auswahl. Wartung und Ersatz nach einem Einsatz sind separat einzuplanen.",
    comparisonFootnote: versions,
    chooseTitle: fr ? "Comment choisir dans cette sélection ?" : "Wie wählen Sie das passende Modell?",
    choose: fr ? [
      { title: labels.choiceTitle, text: labels.choiceText },
      { title: "Accessibilité de l’appareil", text: "Vérifiez les horaires d’accès, la signalétique et les conditions de stockage prévues pour votre lieu d’installation." },
      { title: "Batterie et électrodes", text: "Comparez les dates de remplacement et le prix des consommables. Certains appareils utilisent une cartouche réunissant batterie et électrodes." },
      { title: "Achat et location", text: "Comparez les coûts sur la même durée. Le devis de location précise la durée, les accessoires et les conditions de suivi. La maintenance est à prévoir séparément." },
    ] : [
      { title: labels.choiceTitle, text: labels.choiceText },
      { title: "Zugänglichkeit des Geräts", text: "Prüfen Sie Zugangszeiten, Kennzeichnung und die zulässigen Lagerbedingungen für Ihren Standort." },
      { title: "Batterie und Elektroden", text: "Vergleichen Sie Austauschfristen und Preise für Verbrauchsmaterial. Bei manchen Geräten sind Batterie und Elektroden in einer Kassette kombiniert." },
      { title: "Kauf und Miete", text: "Vergleichen Sie die Kosten über dieselbe Laufzeit. Das Mietangebot nennt Laufzeit, Zubehör und Betreuung. Die Wartung wird separat eingeplant." },
    ],
    faqTitle: fr ? "Questions sur les " + labels.plural : "Fragen zum " + (mode === "DAE" ? "vollautomatischen" : "halbautomatischen") + " Defibrillator",
    faqSubtitle: fr ? "Mode de choc, choix de version et coût de l’appareil." : "Schockmodus, Geräteausführung und Kosten.",
    faq: fr ? [
      { q: labels.q, a: labels.a },
      { q: "Quelle est la différence entre automatique et semi-automatique ?", a: "Les deux appareils analysent le rythme et guident l’utilisateur. Le modèle entièrement automatique délivre le choc sans bouton. Le semi-automatique invite à appuyer sur le bouton de choc." },
      { q: "Pourquoi certaines références figurent-elles dans les deux catégories ?", a: versions },
      { q: "Combien coûte un " + labels.keyword.toLowerCase() + " ?", a: "Les prix catalogue affichés pour cette sélection vont de " + range[0] + " à " + range[1] + " hors TVA. La fiche et le devis précisent la version, le tarif et les accessoires fournis." },
      { q: "Que faut-il vérifier avant de commander ?", a: "Confirmez le mode de choc inscrit sur le devis, la langue de guidage, les consommables et les conditions de stockage du modèle." },
    ] : [
      { q: labels.q, a: labels.a },
      { q: "Was unterscheidet vollautomatische und halbautomatische AED?", a: "Beide Geräte analysieren den Herzrhythmus und geben Anweisungen. Der vollautomatische AED gibt den empfohlenen Schock ohne Tastendruck ab. Der halbautomatische AED fordert zum Drücken der Schocktaste auf." },
      { q: "Warum stehen manche Modelle in beiden Katalogen?", a: versions },
      { q: "Was kostet ein " + (mode === "DAE" ? "vollautomatischer" : "halbautomatischer") + " Defibrillator?", a: "Die angezeigten Katalogpreise reichen von " + range[0] + " bis " + range[1] + " exkl. MwSt. Produktseite und Offerte präzisieren Ausführung, Preis und Zubehör." },
      { q: "Was sollte ich vor der Bestellung prüfen?", a: "Prüfen Sie den Schockmodus in der Offerte, die Sprache der Anweisungen, das Verbrauchsmaterial und die Lagerbedingungen des Modells." },
    ],
    ctaTitleLine1: fr ? "Vous hésitez entre deux modèles ?" : "Sie schwanken zwischen zwei Modellen?",
    ctaTitleLine2: fr ? "Parlons de votre installation." : "Besprechen wir Ihren Standort.",
    ctaText: fr
      ? "Nous vous aidons à comparer les références et à confirmer la version adaptée à votre projet."
      : "Wir helfen Ihnen, die Modelle zu vergleichen und die passende Ausführung für Ihr Projekt zu bestätigen.",
  }
}

export function shockCatalogueMetadata(c: PricingContent, mode: ShockType): Metadata {
  const fr = swissHost + shockPagePath[mode].fr
  const de = swissHost + shockPagePath[mode].de
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: { canonical: c.canonical, languages: { "fr-CH": fr, "de-CH": de, "x-default": fr } },
    openGraph: {
      type: "website", url: c.canonical, title: c.ogTitle, description: c.ogDescription,
      locale: c.lang === "fr" ? "fr_CH" : "de_CH",
      images: [{ url: swissHost + "/images/og-cardiopro-ch.jpg" }],
    },
    twitter: { card: "summary_large_image", title: c.ogTitle, description: c.ogDescription },
  }
}
