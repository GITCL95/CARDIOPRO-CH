import type { Metadata } from "next"
import { portablePagePath, swissHost } from "@/lib/device-paths"
import { formatChfPrice, pricingContent, type PricingContent, type PricingProduct } from "@/lib/pricing"
import type { Locale } from "@/lib/translations"

export const portableCatalogueDate = "2026-12-02"

const references = [
  { label: "PRIMEDIC · myPAD", href: "https://hk.primedic.com/en/blogs/user-guide/%E5%8D%81%E5%9B%9B-%E9%99%84%E9%8C%84" },
  { label: "HeartSine · 350P / 360P / 500P", href: "https://uk.heartsine.com/wp-content/uploads/sites/23/2022/06/0519_H032-019-500-0_350_360_500_User_IE_web.pdf#page=35" },
  { label: "Philips · HeartStart HS1", href: "https://aedshop.philips.com/uk/861282-r01-abu-heartstart-hs1-aed-ready-pack.html" },
]

const portableModels = [
  { id: "primedic-mypad", weight: 1, dimensions: [15.1, 15.1, 7.3], fr: "Le plus petit boîtier", de: "Kleinstes Gehäuse" },
  { id: "primedic-mypad-rcp", weight: 1, dimensions: [15.1, 15.1, 7.3], fr: "Petit boîtier · aide à la RCP", de: "Kleines Gehäuse · CPR-Hilfe" },
  { id: "primedic-mypad-lcd", weight: 1.1, dimensions: [15.1, 15.1, 7.6], fr: "Compact avec écran", de: "Kompakt mit Display" },
  { id: "primedic-mypad-lcd-rcp", weight: 1.1, dimensions: [15.1, 15.1, 7.6], fr: "Écran et aide à la RCP", de: "Display und CPR-Hilfe" },
  { id: "heartsine-360p", weight: 1.1, dimensions: [20, 18.4, 4.8], fr: "Boîtier plat · automatique", de: "Flach · vollautomatisch" },
  { id: "heartsine-350p", weight: 1.1, dimensions: [20, 18.4, 4.8], fr: "Boîtier plat · semi-auto", de: "Flach · halbautomatisch" },
  { id: "heartsine-500p", weight: 1.1, dimensions: [20, 18.4, 4.8], fr: "Boîtier plat · aide à la RCP", de: "Flach · CPR-Hilfe" },
  { id: "philips-hs1", weight: 1.5, dimensions: [21, 19, 7.2], fr: "Compact à cartouche", de: "Kompakt mit Kassette" },
]

const numberFormat = {
  fr: new Intl.NumberFormat("fr-CH", { maximumFractionDigits: 1 }),
  de: new Intl.NumberFormat("de-CH", { maximumFractionDigits: 1 }),
}

function selectedProducts(lang: Locale): PricingProduct[] {
  const catalogue = pricingContent[lang].products
  const format = numberFormat[lang]
  const modeLabels = lang === "fr"
    ? { DAE: "Automatique", DSA: "Semi-automatique", version: "Selon la version" }
    : { DAE: "Vollautomatisch", DSA: "Halbautomatisch", version: "Je nach Ausführung" }
  return portableModels.map((spec) => {
    const product = catalogue.find(({ id }) => id === spec.id)
    if (!product) throw new Error("Missing portable product in Swiss catalogue: " + spec.id)
    return {
      ...product,
      tagline: spec[lang],
      typeLabel: modeLabels[product.type],
      portableSize: {
        weight: (lang === "fr" ? "Env. " : "Ca. ") + format.format(spec.weight) + " kg",
        dimensions: spec.dimensions.map((size) => format.format(size)).join(" × ") + " cm",
      },
    }
  })
}

export function portableCatalogueContent(lang: Locale): PricingContent {
  const base = pricingContent[lang]
  const fr = lang === "fr"
  const relatedLang = fr ? "de" : "fr"
  const products = selectedProducts(lang)
  const prices = products.flatMap(({ price }) => price === null ? [] : [price])
  const lowest = formatChfPrice(Math.min(...prices))
  const keyword = fr ? "Défibrillateur portable" : "Tragbarer Defibrillator"
  const title = keyword + (fr ? " | Modèles légers et compacts" : " | Leichte und kompakte AED")
  const description = fr
    ? "Défibrillateur portable et léger. Comparez le poids, les dimensions et le prix de modèles compacts du catalogue, dès 1 kg environ."
    : "Tragbarer Defibrillator ab rund 1 kg. Vergleichen Sie Gewicht, Abmessungen und Preise kompakter AED aus unserem Sortiment."

  return {
    ...base,
    catalogueType: "portable",
    canonical: swissHost + portablePagePath[lang],
    langAltHref: portablePagePath[relatedLang],
    metaTitle: title, metaDescription: description, ogTitle: title, ogDescription: description,
    breadcrumbCurrent: keyword, breadcrumbCurrentShort: keyword,
    heroBadge: "",
    heroTitleLine1: keyword,
    heroTitleHighlight: fr ? "Léger et compact" : "Leicht und kompakt",
    heroSub: fr
      ? "Pour un tournoi, des déplacements ou un site sans point fixe, le poids compte autant que l’encombrement. Comparez les plus petits appareils de notre sélection et retrouvez leurs fiches, leurs prix et leur mode de choc."
      : "Für Turniere, unterwegs oder an wechselnden Standorten zählen Gewicht und Abmessungen. Vergleichen Sie unsere Auswahl besonders kompakter Geräte mit Produktdetails, Preisen und Schockmodus.",
    introTitle: fr ? "Du poids plume dès 1 kg environ" : "Leichtgewichte ab rund 1 kg",
    formSubtitle: fr ? "Précisez le modèle ou demandez conseil pour vos déplacements." : "Wählen Sie ein Modell oder fragen Sie uns zur Mitnahme unterwegs.",
    formSubject: fr ? "Devis CardioPro Suisse — Défibrillateur portable (FR)" : "Offerte CardioPro Schweiz — Tragbarer Defibrillator (DE)",
    products,
    gridTitle: fr ? products.length + " défibrillateurs légers et compacts" : products.length + " leichte und kompakte Defibrillatoren",
    gridSubtitle: fr
      ? "Sélection de notre catalogue avec un poids nominal d’environ 1 à 1,5 kg et un boîtier de 21 cm maximum sur son plus grand côté. Prix dès " + lowest + " hors TVA."
      : "Auswahl mit einem Nenngewicht von rund 1 bis 1,5 kg und einer längsten Gehäuseseite von höchstens 21 cm. Preis ab " + lowest + " exkl. MwSt.",
    comparisonTitle: fr ? "Comparatif des poids et dimensions" : "Gewicht und Abmessungen im Vergleich",
    comparisonNote: fr ? "Comparez le poids, l’encombrement, le mode de choc et le prix des modèles retenus." : "Vergleichen Sie Gewicht, Abmessungen, Schockmodus und Preis der ausgewählten Modelle.",
    comparisonFootnote: fr
      ? "Dimensions du boîtier sans sacoche. Poids HeartSine avec cartouche Pad-Pak et Philips avec batterie et cartouche d’électrodes. Pour les myPAD, poids nominal de la notice, avec une tolérance de ±0,2 kg. Le poids du kit complet dépend de la sacoche et des accessoires."
      : "Gehäuseabmessungen ohne Tasche. Gewicht bei HeartSine mit Pad-Pak-Kassette und bei Philips mit Batterie und Elektrodenkassette. Bei myPAD gelten die Nenngewichte der Anleitung mit einer Toleranz von ±0,2 kg. Das Transportgewicht hängt von Tasche und Zubehör ab.",
    portableComparison: {
      columns: fr
        ? ["Modèle", "Poids fabricant", "Dimensions du boîtier", "Mode de choc", "Prix d’achat HT"]
        : ["Modell", "Herstellergewicht", "Gehäuseabmessungen", "Schockmodus", "Kaufpreis exkl. MwSt."],
      sourcesLabel: fr ? "Fiches techniques des fabricants" : "Technische Herstellerunterlagen",
      sources: references,
    },
    whyTitle: fr ? "Que vérifier si vous transportez votre DAE ?" : "Was zählt bei einem mobilen Defibrillator?",
    why: fr ? [
      { title: "Poids du kit complet", text: "Ajoutez le poids de la sacoche, des accessoires et des consommables de réserve si vous les transportez avec l’appareil." },
      { title: "Dimensions utiles", text: "Mesurez le rangement prévu. Un boîtier fin se glisse plus facilement dans une sacoche plate. Un boîtier carré peut occuper moins de place en longueur." },
      { title: "Protection et stockage", text: "Vérifiez l’indice de protection et les conditions de température et d’humidité du fabricant. Prévoyez une protection adaptée au trajet." },
      { title: "Accès à destination", text: "Communiquez l’emplacement à l’équipe et vérifiez que le DAE reste accessible. Pour un événement, définissez qui le transporte et qui le récupère." },
    ] : [
      { title: "Gewicht des ganzen Sets", text: "Rechnen Sie Tasche, Zubehör und mitgeführtes Ersatzmaterial zum Gerätegewicht hinzu." },
      { title: "Passende Abmessungen", text: "Messen Sie den verfügbaren Platz. Ein flaches Gehäuse passt leichter in eine flache Tasche. Ein quadratisches Gehäuse benötigt weniger Platz in der Länge." },
      { title: "Schutz und Lagerung", text: "Prüfen Sie Schutzart, Temperatur und Luftfeuchtigkeit gemäss Herstellerangaben. Wählen Sie einen passenden Transportschutz." },
      { title: "Zugang am Einsatzort", text: "Informieren Sie das Team über den Standort und halten Sie den AED zugänglich. Klären Sie für Veranstaltungen Transport und Rückgabe." },
    ],
    chooseTitle: fr ? "Quel modèle privilégier selon l’usage ?" : "Welche Bauform passt zu Ihrem Einsatz?",
    choose: fr ? [
      { title: "Un boîtier court pour la sacoche", text: "Les Primedic myPAD ne mesurent que 15,1 cm sur leur plus grand côté. Comparez les versions avec écran ou assistance aux compressions selon le kit choisi." },
      { title: "Le boîtier le plus fin", text: "Les HeartSine 350P, 360P et 500P font 4,8 cm d’épaisseur. Le 360P déclenche le choc automatiquement. Les 350P et 500P utilisent un bouton de choc." },
      { title: "Une cartouche d’électrodes à remplacer", text: "Le Philips HeartStart HS1 associe un boîtier de 21 × 19 × 7,2 cm à une cartouche d’électrodes. Son poids d’environ 1,5 kg comprend la batterie et la cartouche." },
    ] : [
      { title: "Wenig Platz in der Tasche", text: "Die längste Gehäuseseite der Primedic myPAD misst 15,1 cm. Vergleichen Sie je nach Set die Versionen mit Display oder Unterstützung für Herzdruckmassage." },
      { title: "Besonders flaches Gehäuse", text: "HeartSine 350P, 360P und 500P sind 4,8 cm dick. Der 360P gibt den Schock automatisch ab. Beim 350P und 500P wird die Schocktaste gedrückt." },
      { title: "Wechselbare Elektrodenkassette", text: "Der Philips HeartStart HS1 hat ein Gehäuse von 21 × 19 × 7,2 cm. Sein Gewicht von rund 1,5 kg umfasst Batterie und Elektrodenkassette." },
    ],
    faqTitle: fr ? "Questions sur les défibrillateurs portables" : "Fragen zu tragbaren Defibrillatoren",
    faqSubtitle: fr ? "Poids, encombrement et transport." : "Gewicht, Abmessungen und Transport.",
    faq: fr ? [
      { q: "Quel est le défibrillateur le plus léger de cette sélection ?", a: "Les Primedic myPAD sans écran sont annoncés autour de 1 kg, avec une tolérance de ±0,2 kg. Les HeartSine 350P, 360P et 500P pèsent 1,1 kg avec la cartouche Pad-Pak." },
      { q: "Quel modèle prend le moins de place ?", a: "Les Primedic myPAD ont le plus petit côté maximal de la sélection, à 15,1 cm. Les HeartSine sont les plus fins avec 4,8 cm. Mesurez l’espace de rangement avant de choisir." },
      { q: "Est-ce qu’un défibrillateur léger est forcément automatique ?", a: "La portabilité et le mode de choc sont deux critères distincts. Le tableau précise quand un appareil est entièrement automatique, semi-automatique ou disponible selon la version." },
      { q: "Quel poids faut-il prévoir avec la sacoche ?", a: "Le poids total dépend de la sacoche, des consommables de réserve et des éventuels accessoires externes. Demandez le détail du kit dans le devis." },
    ] : [
      { q: "Welcher Defibrillator ist in dieser Auswahl am leichtesten?", a: "Die Primedic myPAD ohne Display sind mit rund 1 kg bei einer Toleranz von ±0,2 kg angegeben. HeartSine 350P, 360P und 500P wiegen mit Pad-Pak-Kassette 1,1 kg." },
      { q: "Welches Modell beansprucht am wenigsten Platz?", a: "Die Primedic myPAD haben die kürzeste maximale Gehäuseseite mit 15,1 cm. Die HeartSine-Geräte sind am flachsten mit 4,8 cm. Messen Sie vor der Auswahl den verfügbaren Platz." },
      { q: "Ist ein leichter AED immer vollautomatisch?", a: "Tragbarkeit und Schockmodus sind eigenständige Kriterien. Die Tabelle zeigt, ob ein Modell vollautomatisch, halbautomatisch oder in verschiedenen Versionen erhältlich ist." },
      { q: "Wie schwer ist der Defibrillator mit Tasche?", a: "Das Gesamtgewicht hängt von der Tasche, dem Ersatzmaterial und externem Zubehör ab. Lassen Sie sich den Lieferumfang in der Offerte bestätigen." },
    ],
    ctaTitleLine1: fr ? "Un appareil à emporter ?" : "Ein AED für unterwegs?",
    ctaTitleLine2: fr ? "Comparons le poids du kit complet." : "Vergleichen wir das komplette Set.",
    ctaText: fr
      ? "Indiquez vos contraintes de transport. Nous vous aidons à comparer les dimensions, le mode de choc et la configuration de chaque appareil."
      : "Nennen Sie uns Ihre Transportanforderungen. Wir helfen Ihnen, Abmessungen, Schockmodus und Ausführung zu vergleichen.",
  }
}

export function portableCatalogueMetadata(c: PricingContent): Metadata {
  return {
    title: { absolute: c.metaTitle }, description: c.metaDescription,
    alternates: {
      canonical: c.canonical,
      languages: { "fr-CH": swissHost + portablePagePath.fr, "de-CH": swissHost + portablePagePath.de, "x-default": swissHost + portablePagePath.fr },
    },
    openGraph: {
      type: "website", url: c.canonical, title: c.ogTitle, description: c.ogDescription,
      locale: c.lang === "fr" ? "fr_CH" : "de_CH",
      images: [{ url: swissHost + "/images/og-cardiopro-ch.jpg" }],
    },
    twitter: { card: "summary_large_image", title: c.ogTitle, description: c.ogDescription },
  }
}
