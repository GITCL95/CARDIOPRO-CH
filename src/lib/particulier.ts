import { devicePath, pricePagePath, swissHost } from "@/lib/device-paths"
import { priceCurrency, pricingContent, type PricingProduct } from "@/lib/pricing"
import { pricingRangeChf } from "@/lib/pricing-products"
import { rentalMonthlyChf } from "@/lib/rental-rates"
import {
  buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildWebsiteSchema,
  CONTENT_DATE_PUBLISHED, ORGANIZATION_ID, WEBSITE_ID,
} from "@/lib/schema"
import type { QuoteFormContent } from "@/components/shared/QuoteModal"
import type { Locale } from "@/lib/translations"

export const particulierPagePath = {
  fr: "/fr/defibrillateur-particulier/",
  de: "/de/defibrillator-privat/",
} as const

export const particulierUpdated = "2026-12-02"

const rentalPath = { fr: "/fr/location-defibrillateur/", de: "/de/defibrillator-mieten/" }
const vatPermille = 81

function withVat(net: number) {
  return Math.round(net * (1000 + vatPermille) / 10) / 100
}

function formatPrice(gross: number, lang: Locale) {
  const amount = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "de-CH", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(gross)
  return lang === "fr" ? amount + " CHF" : "CHF " + amount
}

const modelDetails = [
  {
    id: "heartsine-360p",
    fr: { label: "Compact et automatique", use: "Pour un foyer qui veut un appareil léger avec déclenchement automatique du choc.", care: "Cartouche Pad-Pak réunissant batterie et électrodes. Cartouche enfant compatible en option." },
    de: { label: "Kompakt und vollautomatisch", use: "Für Haushalte, die ein leichtes Gerät mit vollautomatischer Schockabgabe suchen.", care: "Pad-Pak-Kassette mit Batterie und Elektroden. Kompatible Kinderkassette optional erhältlich." },
  },
  {
    id: "iaed-s1",
    fr: { label: "Électrodes universelles", use: "Pour garder un seul jeu d’électrodes compatible adulte et enfant. Faites confirmer la version et le mode de choc.", care: "Électrodes universelles. Vérifiez avec le conseiller le passage en mode enfant et le kit fourni." },
    de: { label: "Universalelektroden", use: "Für Haushalte, die einen Elektrodensatz für Erwachsene und Kinder wünschen. Geräteversion und Schockmodus bestätigen lassen.", care: "Universalelektroden. Fragen Sie nach dem Wechsel in den Kindermodus und dem mitgelieferten Zubehör." },
  },
  {
    id: "fred-pa-1",
    fr: { label: "Démarrage à l’ouverture", use: "Pour un appareil qui se met en marche à l’ouverture du capot.", care: "Électrodes préconnectées. Autonomie nominale de la batterie en veille jusqu’à six ans selon le fabricant.", weight: "Env. 2,5 kg" },
    de: { label: "Start beim Öffnen", use: "Für alle, die ein Gerät suchen, das sich beim Öffnen der Abdeckung einschaltet.", care: "Vorangeschlossene Elektroden. Bereitschaftsdauer der Batterie laut Hersteller bis zu sechs Jahre.", weight: "Ca. 2.5 kg" },
  },
] as const

type Model = Pick<PricingProduct, "model" | "typeLabel" | "image" | "weight" | "warranty"> & {
  gross: number; priceLabel: string; href: string; label: string; use: string; care: string
}

function homeModels(lang: Locale): Model[] {
  return modelDetails.map(({ id, ...details }) => {
    const product = pricingContent[lang].products.find((item) => item.id === id)
    if (!product || product.price === null) throw new Error("Missing priced home AED: " + id)
    const gross = withVat(product.price)
    const model = product.model.startsWith(product.brand) ? product.model : product.brand + " " + product.model
    return { ...product, ...details[lang], model, gross, priceLabel: formatPrice(gross, lang), href: devicePath(id, lang) }
  })
}

type Choice = { title: string; text: string; action: string }
type Offer = { title: string; priceLabel: string; gross: number; terms: string; text: string; href: string; linkLabel: string }

export interface ParticulierContent extends QuoteFormContent {
  metaTitle: string
  metaDescription: string
  ogTitle: string
  ogDescription: string
  breadcrumbHome: string
  breadcrumbCurrent: string
  heroTitle: string
  heroSub: string
  heroCatalog: string
  heroModel: string
  taxLabel: string
  formTitle: string
  formProject: string
  formPlaceholder: string
  formOptions: string[]
  modelsTitle: string
  modelsIntro: string
  models: Model[]
  modelLink: string
  compareTitle: string
  compareColumns: [string, string, string, string]
  allModels: string
  situationsTitle: string
  situations: Choice[]
  offersTitle: string
  offers: Offer[]
  checklistTitle: string
  checklist: { title: string; text: string }[]
  emergencyTitle: string
  emergencyText: string
  emergencySource: { label: string; href: string }
  faqTitle: string
  faq: { q: string; a: string }[]
  finalTitle: string
  finalText: string
  footerRent: string
  footerBuy: string
}

const titles = {
  fr: "Défibrillateur pour la maison | Comparez 3 modèles",
  de: "Defibrillator für zu Hause | 3 Geräte im Vergleich",
}
const descriptions = {
  fr: "Défibrillateur pour la maison, une résidence secondaire ou un immeuble. Comparez trois DAE, leurs prix TTC et l’entretien. Un conseiller vous oriente.",
  de: "Defibrillator für zu Hause, fürs Ferienhaus oder Mehrfamilienhaus. Vergleichen Sie drei AED, Preise inkl. MwSt. und Wartung. Wir beraten Sie gerne.",
}

const modelsFr = homeModels("fr")
const modelsDe = homeModels("de")
const homeMin = Math.min(...modelsFr.map(({ gross }) => gross))
const oneMonth = withVat(rentalMonthlyChf[1])
const longTermMonthly = withVat(rentalMonthlyChf[60])
const fr: ParticulierContent = {
  lang: "fr", canonical: swissHost + particulierPagePath.fr,
  metaTitle: titles.fr, metaDescription: descriptions.fr, ogTitle: titles.fr, ogDescription: descriptions.fr,
  breadcrumbHome: "Accueil", breadcrumbCurrent: "Particuliers",
  heroTitle: "Défibrillateur pour la maison",
  heroSub: "Vous cherchez un défibrillateur pour votre domicile, une résidence secondaire ou votre immeuble ? Comparez trois appareils et leur entretien avant de choisir.",
  heroCatalog: "Comparer les trois modèles",
  heroModel: "Voir le modèle présenté",
  taxLabel: "TVA comprise",
  formTitle: "Un conseiller vous oriente",
  formSubtitle: "Expliquez-nous où vous souhaitez installer le défibrillateur. On vous rappelle pour vous aider à choisir.",
  formName: "Votre nom", formPhone: "Téléphone", formEmail: "E-mail",
  formProject: "Où souhaitez-vous l’installer ?",
  formPlaceholder: "Choisir un lieu (facultatif)",
  formOptions: ["À mon domicile", "Dans une résidence secondaire", "Dans les parties communes d’un immeuble", "J’ai besoin d’un conseil"],
  formSubmit: "Être rappelé gratuitement",
  formLegal: "Vos coordonnées servent à vous recontacter au sujet de cette demande.",
  formSubject: "Conseil CardioPro Suisse — Défibrillateur à domicile (FR)",
  modelsTitle: "Trois défibrillateurs pour le domicile",
  modelsIntro: "Choisissez selon le mode de choc, le poids et les consommables à remplacer. Demandez la langue de guidage et la configuration exacte avant de commander.",
  models: modelsFr, modelLink: "Voir la fiche produit",
  compareTitle: "Comparatif des trois modèles",
  compareColumns: ["Modèle", "Mode de choc", "Poids", "Garantie"],
  allModels: "Voir les " + pricingRangeChf.count + " défibrillateurs du catalogue",
  situationsTitle: "Où souhaitez-vous installer votre défibrillateur ?",
  situations: [
    { title: "Votre maison ou appartement", text: "Choisissez un endroit connu de tous à la maison. Un couloir ou une entrée peut convenir si les conditions de stockage du fabricant sont respectées.", action: "À comparer · guidage vocal, consommables et configuration enfant si nécessaire." },
    { title: "Votre résidence secondaire", text: "Anticipez les périodes où le logement est fermé. Si l’appareil voyage entre deux résidences, prévoyez une sacoche et vérifiez les conditions de transport.", action: "À comparer · poids, température de stockage et contrôle à chaque arrivée." },
    { title: "Les parties communes d’un immeuble", text: "Discutez de l’emplacement avec la régie ou la copropriété. Vérifiez que les résidents peuvent atteindre l’appareil aux heures où ils en auraient besoin.", action: "À prévoir · armoire adaptée, signalétique et personne chargée des contrôles." },
  ],
  offersTitle: "Acheter ou louer pour la maison ?",
  offers: [
    { title: "Acheter pour équiper votre domicile", priceLabel: "Dès " + formatPrice(homeMin, "fr"), gross: homeMin, terms: "TVA comprise · prix de l’appareil", text: "Pour une installation durable. Vérifiez sur le devis les accessoires fournis et le coût des consommables de remplacement.", href: pricePagePath.fr, linkLabel: "Comparer les appareils et leurs prix" },
    { title: "Louer pour un besoin temporaire", priceLabel: formatPrice(oneMonth, "fr"), gross: oneMonth, terms: "TVA comprise · pour un mois, hors maintenance", text: "Pour un projet limité dans le temps. Précisez votre calendrier, le lieu d’utilisation et les accessoires dont vous avez besoin.", href: rentalPath.fr, linkLabel: "Voir les durées et conditions de location" },
  ],
  checklistTitle: "Avant et après l’installation",
  checklist: [
    { title: "Choisir un emplacement accessible", text: "Repérez un endroit connu du foyer et respectez les plages de température et d’humidité du modèle." },
    { title: "Informer les personnes présentes", text: "Montrez l’emplacement aux proches et, dans un immeuble, indiquez-le aux résidents." },
    { title: "Vérifier l’appareil et ses consommables", text: "Suivez le voyant d’état, les consignes d’entretien et les dates indiquées par le fabricant. Après un usage, faites remettre l’appareil en état selon sa notice." },
  ],
  emergencyTitle: "En cas d’arrêt cardiaque",
  emergencyText: "Si une personne est inconsciente et respire anormalement ou ne respire pas, appelez le 144. Suivez les consignes du 144, commencez la réanimation et demandez à quelqu’un d’apporter le DAE si possible. Allumez l’appareil dès qu’il est disponible et suivez ses instructions.",
  emergencySource: { label: "Consulter l’algorithme BLS-AED du SRC", href: "https://www.resuscitation.ch/fileadmin/user_upload/Kursinformationen/Kursinformationen_2025/BLS-AED-SRC_Algorithme_FR_neu.pdf#page=1" },
  faqTitle: "Vos questions sur le défibrillateur à domicile",
  faq: [
    { q: "Quel défibrillateur choisir pour la maison ?", a: "Comparez le mode de choc, la langue du guidage vocal, le poids et les consommables. Pour équiper un logement où vit une personne suivie pour un problème cardiaque, discutez de la situation avec son médecin." },
    { q: "Quel est le prix d’un défibrillateur pour un particulier ?", a: "Les modèles présentés commencent à " + formatPrice(homeMin, "fr") + " TVA comprise. Vérifiez au devis les accessoires inclus et le coût des consommables." },
    { q: "Peut-on louer un défibrillateur pour un mois ?", a: "Oui, la formule d’un mois est à " + formatPrice(oneMonth, "fr") + " TVA comprise, hors maintenance. Consultez les conditions et les durées proposées." },
    { q: "Que faut-il prévoir si des enfants fréquentent le logement ?", a: "Vérifiez la configuration pédiatrique propre à l’appareil, ses limites d’âge ou de poids et la disponibilité de la cartouche ou des électrodes appropriées. Référez-vous à la notice du modèle." },
    { q: "Quel entretien faut-il prévoir à la maison ?", a: "Contrôlez l’indicateur d’état et les dates des électrodes et de la batterie selon la notice. Les échéances changent d’un modèle à l’autre. Demandez le prix des consommables lors du devis." },
    { q: "Peut-on partager le DAE avec les voisins ?", a: "Pour les parties communes, définissez avec la copropriété ou la régie l’emplacement, les horaires d’accès et la personne qui suivra les contrôles. Informez ensuite les résidents." },
  ],
  finalTitle: "Vous hésitez entre deux modèles ?",
  finalText: "Indiquez le lieu d’installation et votre budget. Un conseiller vous aide à comparer les appareils et leurs consommables.",
  footerRent: "Location dès " + formatPrice(longTermMonthly, "fr") + " par mois sur 60 mois, TVA comprise, hors maintenance",
  footerBuy: "Achat dès " + formatPrice(homeMin, "fr") + " TVA comprise",
}

const de: ParticulierContent = {
  lang: "de", canonical: swissHost + particulierPagePath.de,
  metaTitle: titles.de, metaDescription: descriptions.de, ogTitle: titles.de, ogDescription: descriptions.de,
  breadcrumbHome: "Startseite", breadcrumbCurrent: "Privatpersonen",
  heroTitle: "Defibrillator für zu Hause",
  heroSub: "Sie suchen einen Defibrillator für Ihr Zuhause, Ihr Ferienhaus oder Ihr Mehrfamilienhaus? Vergleichen Sie drei Geräte und den Wartungsaufwand vor dem Kauf.",
  heroCatalog: "Drei Modelle vergleichen",
  heroModel: "Vorgestelltes Modell ansehen",
  taxLabel: "inkl. MwSt.",
  formTitle: "Wir beraten Sie gerne",
  formSubtitle: "Teilen Sie uns mit, wo Sie den Defibrillator aufstellen möchten. Wir rufen Sie an und helfen bei der Auswahl.",
  formName: "Ihr Name", formPhone: "Telefon", formEmail: "E-Mail",
  formProject: "Wo möchten Sie den AED aufstellen?",
  formPlaceholder: "Standort auswählen (optional)",
  formOptions: ["Bei mir zu Hause", "In einem Ferienhaus", "Im Gemeinschaftsbereich eines Mehrfamilienhauses", "Ich wünsche eine Beratung"],
  formSubmit: "Kostenlosen Rückruf anfragen",
  formLegal: "Wir verwenden Ihre Kontaktdaten zur Beantwortung dieser Anfrage.",
  formSubject: "Beratung CardioPro Schweiz — Defibrillator für zu Hause (DE)",
  modelsTitle: "Drei Defibrillatoren für zu Hause",
  modelsIntro: "Vergleichen Sie Schockmodus, Gewicht und Verbrauchsmaterial. Lassen Sie sich vor der Bestellung die Sprache der Sprachführung und die Ausstattung bestätigen.",
  models: modelsDe, modelLink: "Produktdetails ansehen",
  compareTitle: "Die drei Modelle im Vergleich",
  compareColumns: ["Modell", "Schockmodus", "Gewicht", "Garantie"],
  allModels: "Alle " + pricingRangeChf.count + " Defibrillatoren im Katalog ansehen",
  situationsTitle: "Wo möchten Sie Ihren Defibrillator aufstellen?",
  situations: [
    { title: "Zu Hause oder in Ihrer Wohnung", text: "Wählen Sie einen Ort, den alle im Haushalt kennen. Flur oder Eingangsbereich können sich eignen, wenn die Lagervorgaben des Herstellers eingehalten werden.", action: "Vergleichen · Sprache, Verbrauchsmaterial und bei Bedarf Kinderausstattung." },
    { title: "In Ihrem Ferienhaus", text: "Planen Sie Zeiten ein, in denen das Haus geschlossen bleibt. Wenn das Gerät zwischen zwei Wohnorten mitreist, wählen Sie eine Tasche und prüfen Sie die Transportbedingungen.", action: "Vergleichen · Gewicht, Lagertemperatur und Kontrolle bei jeder Ankunft." },
    { title: "Im Gemeinschaftsbereich eines Mehrfamilienhauses", text: "Besprechen Sie den Standort mit der Verwaltung oder der Eigentümergemeinschaft. Prüfen Sie, ob die Bewohnenden das Gerät bei Bedarf erreichen können.", action: "Einplanen · geeigneter Schrank, Kennzeichnung und Zuständigkeit für Kontrollen." },
  ],
  offersTitle: "Defibrillator für zu Hause kaufen oder mieten?",
  offers: [
    { title: "Für Ihr Zuhause kaufen", priceLabel: "Ab " + formatPrice(homeMin, "de"), gross: homeMin, terms: "Inkl. MwSt. · Gerätepreis", text: "Für eine dauerhafte Ausstattung. Prüfen Sie das mitgelieferte Zubehör und den Preis des Verbrauchsmaterials in der Offerte.", href: pricePagePath.de, linkLabel: "Geräte und Preise vergleichen" },
    { title: "Für einen vorübergehenden Bedarf mieten", priceLabel: formatPrice(oneMonth, "de"), gross: oneMonth, terms: "Inkl. MwSt. · für einen Monat, ohne Wartung", text: "Für ein zeitlich begrenztes Vorhaben. Nennen Sie Zeitraum, Einsatzort und gewünschtes Zubehör.", href: rentalPath.de, linkLabel: "Mietlaufzeiten und Bedingungen ansehen" },
  ],
  checklistTitle: "Vor und nach der Installation",
  checklist: [
    { title: "Zugänglichen Standort wählen", text: "Wählen Sie einen bekannten Standort im Haushalt. Beachten Sie die Vorgaben für Temperatur und Luftfeuchtigkeit des Modells." },
    { title: "Anwesende informieren", text: "Zeigen Sie Angehörigen den Standort. Informieren Sie in einem Mehrfamilienhaus auch die Bewohnenden." },
    { title: "Gerät und Verbrauchsmaterial prüfen", text: "Beachten Sie Statusanzeige, Wartungshinweise und Fristen des Herstellers. Lassen Sie das Gerät nach einem Einsatz gemäss Anleitung wieder einsatzbereit machen." },
  ],
  emergencyTitle: "Bei einem Kreislaufstillstand",
  emergencyText: "Ist eine Person bewusstlos und atmet nicht normal oder gar nicht, rufen Sie 144 an. Folgen Sie der Anleitung der Notrufzentrale, beginnen Sie mit der Wiederbelebung und lassen Sie wenn möglich einen AED holen. Schalten Sie das Gerät ein, sobald es verfügbar ist, und folgen Sie seinen Anweisungen.",
  emergencySource: { label: "BLS-AED-Algorithmus des SRC ansehen", href: "https://www.resuscitation.ch/guidelines-2025" },
  faqTitle: "Ihre Fragen zum Defibrillator für zu Hause",
  faq: [
    { q: "Welcher Defibrillator eignet sich für zu Hause?", a: "Vergleichen Sie Schockmodus, Sprache der Sprachführung, Gewicht und Verbrauchsmaterial. Soll das Gerät für eine Person mit einer ärztlich betreuten Herzerkrankung angeschafft werden, besprechen Sie die Situation mit der behandelnden Fachperson." },
    { q: "Was kostet ein Defibrillator für Privatpersonen?", a: "Die vorgestellten Modelle gibt es ab " + formatPrice(homeMin, "de") + " inkl. MwSt. Prüfen Sie in der Offerte, welches Zubehör enthalten ist und was das Verbrauchsmaterial kostet." },
    { q: "Kann ich einen Defibrillator für einen Monat mieten?", a: "Ja, die Miete für einen Monat kostet " + formatPrice(oneMonth, "de") + " inkl. MwSt., ohne Wartung. Beachten Sie die Mietbedingungen und die angebotenen Laufzeiten." },
    { q: "Was ist zu beachten, wenn sich Kinder dort aufhalten?", a: "Prüfen Sie die Kinderausstattung des Geräts, die Alters- oder Gewichtsgrenzen und die Verfügbarkeit passender Kassetten oder Elektroden. Beachten Sie die Bedienungsanleitung." },
    { q: "Welche Wartung ist zu Hause erforderlich?", a: "Prüfen Sie Statusanzeige und Ablaufdaten der Elektroden und Batterie gemäss Anleitung. Die Fristen hängen vom Modell ab. Fragen Sie in der Offerte nach den Kosten für Verbrauchsmaterial." },
    { q: "Können wir den AED mit Nachbarn teilen?", a: "Klären Sie für Gemeinschaftsbereiche den Standort, die Zugangszeiten und die Zuständigkeit für Kontrollen mit der Eigentümergemeinschaft oder Verwaltung. Informieren Sie danach die Bewohnenden." },
  ],
  finalTitle: "Sie schwanken zwischen zwei Modellen?",
  finalText: "Schildern Sie Standort und Budget. Wir helfen Ihnen, die Geräte und ihr Verbrauchsmaterial zu vergleichen.",
  footerRent: "Miete ab " + formatPrice(longTermMonthly, "de") + " pro Monat bei 60 Monaten, inkl. MwSt., ohne Wartung",
  footerBuy: "Kauf ab " + formatPrice(homeMin, "de") + " inkl. MwSt.",
}

export const particulierContent: Record<Locale, ParticulierContent> = { fr, de }

export function buildParticulierJsonLd(c: ParticulierContent) {
  const breadcrumb = buildBreadcrumbSchema(c.canonical, c.breadcrumbHome, c.breadcrumbCurrent, c.lang)
  const serviceId = c.canonical + "#service"
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(c.lang),
      buildWebsiteSchema(),
      {
        "@type": "WebPage", "@id": c.canonical + "#webpage",
        url: c.canonical, name: c.metaTitle, description: c.metaDescription,
        inLanguage: c.lang + "-CH", datePublished: CONTENT_DATE_PUBLISHED, dateModified: particulierUpdated,
        isPartOf: { "@id": WEBSITE_ID }, breadcrumb: { "@id": breadcrumb["@id"] },
        mainEntity: { "@id": serviceId }, citation: [c.emergencySource.href],
      },
      breadcrumb,
      {
        "@type": "Service", "@id": serviceId, name: c.heroTitle, description: c.metaDescription,
        provider: { "@id": ORGANIZATION_ID }, areaServed: { "@type": "Country", name: "Switzerland" },
        audience: { "@type": "PeopleAudience", name: c.breadcrumbCurrent },
        hasOfferCatalog: {
          "@type": "OfferCatalog", name: c.offersTitle,
          itemListElement: c.offers.map((offer, index) => ({
            "@type": "Offer", name: offer.title, url: swissHost + offer.href,
            description: offer.priceLabel + ". " + offer.terms,
            priceSpecification: index === 0
              ? { "@type": "PriceSpecification", minPrice: offer.gross, priceCurrency, valueAddedTaxIncluded: true }
              : {
                  "@type": "UnitPriceSpecification", price: offer.gross, priceCurrency, valueAddedTaxIncluded: true,
                  unitCode: "MON", billingDuration: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
                },
          })),
        },
      },
      buildFaqSchema(c.canonical, c.lang, c.faq),
    ],
  }
}
