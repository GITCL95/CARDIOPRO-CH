import { devicePath, pricePagePath, swissHost } from "@/lib/device-paths"
import { formatChfPrice, priceCurrency, pricingContent } from "@/lib/pricing"
import { pricingRangeChf } from "@/lib/pricing-products"
import { rentalMonthlyChf, rentalStartingPrice } from "@/lib/rental-rates"
import { buildFaqSchema, buildOrganizationSchema, buildWebsiteSchema, CONTENT_DATE_PUBLISHED, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/schema"
import type { QuoteFormContent } from "@/components/shared/QuoteModal"
import type { Locale } from "@/lib/translations"

export const enterprisePagePath = {
  fr: "/fr/defibrillateur-entreprise/",
  de: "/de/defibrillator-betriebe/",
} as const

export const enterpriseUpdated = "2026-12-02"

const rentalPath = { fr: "/fr/location-defibrillateur/", de: "/de/defibrillator-mieten/" } as const
const { minPrice, count } = pricingRangeChf

const sources = {
  fr: [
    { label: "Fedlex · art. 36 OLT 3", href: "https://www.fedlex.admin.ch/eli/cc/1993/2553_2553_2553/fr#art_36" },
    { label: "SECO · commentaire de l’art. 36", href: "https://www.seco.admin.ch/dam/fr/sd-web/RGhNMVfJ3hM2/ArGV3-Artikel-36-SECO-AB-2024-FR.pdf" },
    { label: "Suva · recommandations sur les DAE", href: "https://www.suva.ch/fr-ch/prevention/regles-vitales-et-dispositions/directive-msst/recommandation-achat-utilisation-defibrillateurs" },
    { label: "CFST · mise à jour de la directive MSST 6508", href: "https://www.ekas.admin.ch/fr/mise-a-jour-des-annexes-de-la-directive-msst" },
    { label: "SRC · lignes directrices et calendrier", href: "https://www.resuscitation.ch/fr/guidelines-2025" },
    { label: "SECO · inspections cantonales du travail", href: "https://www.seco.admin.ch/fr/inspections-cantonales-du-travail" },
  ],
  de: [
    { label: "Fedlex · Art. 36 ArGV 3", href: "https://www.fedlex.admin.ch/eli/cc/1993/2553_2553_2553/de#art_36" },
    { label: "SECO · Wegleitung zu Art. 36", href: "https://www.seco.admin.ch/dam/de/sd-web/RGhNMVfJ3hM2/ArGV3-Artikel-36-SECO-AB-2024-DE.pdf" },
    { label: "Suva · Empfehlungen zu Defibrillatoren", href: "https://www.suva.ch/de-ch/praevention/lebenswichtige-regeln-und-bestimmungen/asa-richtlinie/empfehlung-kauf-einsatz-defibrillatoren" },
    { label: "EKAS · Überarbeitung der ASA-Richtlinie 6508", href: "https://www.ekas.admin.ch/de/anhaenge-der-asa-richtlinie-ueberarbeitet" },
    { label: "SRC · Guidelines und Zeitplan", href: "https://www.resuscitation.ch/guidelines-2025" },
    { label: "SECO · kantonale Arbeitsinspektorate", href: "https://www.seco.admin.ch/dam/de/sd-web/vLbZRvQBIDoZ/Durchfuehrungsorgane-Adressen-kant-Arbeitsinspektion-SECO-2026-D-F-I.pdf" },
  ],
}

const duties = {
  fr: [
    { title: "Organisation des premiers secours", text: "L’employeur prévoit des moyens adaptés aux risques, à la taille et à l’emplacement du site. Le matériel doit être accessible et signalé. Du personnel formé et des locaux adaptés sont prévus lorsque la situation l’exige." },
    { title: "Quand envisager un défibrillateur", text: "La Suva recommande d’envisager un DAE dans les lieux très fréquentés. Tenez aussi compte des risques du site, de l’accès des secours et des horaires de travail. Intégrez le DAE au plan d’urgence s’il est installé." },
    { title: "Secouristes et délai d’intervention", text: "Le SECO fixe comme objectif l’arrivée des secouristes sur les lieux de l’incident dans les trois minutes pendant l’activité. Leur formation couvre le maniement du DAE lorsque l’entreprise en dispose." },
  ],
  de: [
    { title: "Erste Hilfe organisieren", text: "Der Arbeitgeber stellt Mittel bereit, die zu den Gefährdungen, zur Grösse und zur Lage des Betriebs passen. Die Ausrüstung muss erreichbar und gekennzeichnet sein. Bei Bedarf sind geschultes Personal und geeignete Räume vorzusehen." },
    { title: "Wann ein Defibrillator sinnvoll ist", text: "Die Suva empfiehlt, einen AED an stark frequentierten Orten in Erwägung zu ziehen. Berücksichtigen Sie Gefährdungen, den Zugang für Rettungsdienste und die Arbeitszeiten. Binden Sie einen vorhandenen AED ins Notfallkonzept ein." },
    { title: "Ersthelfende und Einsatzzeit", text: "Das SECO nennt als Ziel, dass Ersthelfende während der Betriebszeiten innerhalb von drei Minuten am Ereignisort eintreffen. Ist ein AED vorhanden, gehört seine Handhabung zur Ausbildung der Ersthelfenden." },
  ],
}

const timeline = {
  fr: [
    { date: "2024", title: "Commentaire de l’article 36", text: "Le SECO détaille le plan de premiers secours, la disponibilité des moyens et les compétences des secouristes.", source: sources.fr[1] },
    { date: "2025", title: "Révision des annexes de la directive MSST", text: "La CFST a adopté le 23 octobre 2025 la révision des annexes de la directive 6508. La mise à jour concerne notamment l’identification des dangers particuliers.", source: sources.fr[3] },
    { date: "2026", title: "Transition des cours reconnus", text: "En février 2026, le SRC a ouvert les démarches de reconnaissance des cours selon ses lignes directrices 2025 et la mise à jour des instructeurs.", source: sources.fr[4] },
    { date: "2027", title: "Cours reconnus selon les lignes directrices 2025", text: "La période transitoire pour dispenser les cours selon les lignes directrices 2021 se termine le 31 décembre 2026. Le cadre fédéral publié au 2 décembre 2026 n’instaure aucune nouvelle obligation générale d’achat d’un DAE pour 2027.", source: sources.fr[4] },
  ],
  de: [
    { date: "2024", title: "Wegleitung zu Artikel 36", text: "Das SECO erläutert das Erste-Hilfe-Konzept, die Verfügbarkeit der Einsatzmittel und die Kompetenzen der Ersthelfenden.", source: sources.de[1] },
    { date: "2025", title: "Überarbeitete Anhänge der ASA-Richtlinie", text: "Die EKAS verabschiedete am 23. Oktober 2025 die überarbeiteten Anhänge der Richtlinie 6508. Die Änderungen betreffen unter anderem die Ermittlung besonderer Gefährdungen.", source: sources.de[3] },
    { date: "2026", title: "Umstellung der anerkannten Kurse", text: "Im Februar 2026 startete der SRC das Anerkennungsverfahren für Kurse nach den Guidelines 2025 und die Weiterbildung der Instruktorinnen und Instruktoren.", source: sources.de[4] },
    { date: "2027", title: "Anerkannte Kurse nach den Guidelines 2025", text: "Die Übergangsfrist für Kurse nach den Guidelines 2021 endet am 31. Dezember 2026. Das bis zum 2. Dezember 2026 publizierte Bundesrecht sieht für 2027 keine neue allgemeine Pflicht zur Anschaffung eines AED vor.", source: sources.de[4] },
  ],
}

const productExamples = [
  { id: "heartsine-360p", label: "HeartSine 360P",
    fr: { context: "Bureaux et commerces", detail: "Format compact, avec batterie et électrodes réunies dans une cartouche." },
    de: { context: "Büros und Geschäfte", detail: "Kompaktes Gerät mit Batterie und Elektroden in einer gemeinsamen Kassette." } },
  { id: "reanibex-100", label: "Bexen Reanibex 100",
    fr: { context: "Plusieurs sites", detail: "Version connectée pour suivre l’état du matériel à distance, selon la configuration retenue." },
    de: { context: "Mehrere Standorte", detail: "Vernetzte Ausführung zur Fernüberwachung des Gerätezustands, abhängig von der Konfiguration." } },
  { id: "zoll-aed-3", label: "ZOLL AED 3",
    fr: { context: "Équipes de premiers secours", detail: "Écran couleur et retour d’information pendant les compressions thoraciques." },
    de: { context: "Betriebliche Ersthelfende", detail: "Farbdisplay und Rückmeldung bei der Herzdruckmassage." } },
] as const

function featuredProducts(lang: Locale) {
  return productExamples.map(({ id, label, ...copy }) => {
    const product = pricingContent[lang].products.find((item) => item.id === id)
    if (!product) throw new Error(`Référence introuvable dans le catalogue suisse : ${id}`)
    return { label, ...copy[lang], href: devicePath(id, lang), image: product.image }
  })
}

export interface EnterpriseContent extends QuoteFormContent {
  metaTitle: string
  metaDescription: string
  ogTitle: string
  ogDescription: string
  heroTitle: string
  heroSub: string
  breadcrumbHome: string
  formTitle: string
  formCompany: string
  formNeed: string
  formChoices: string[]
  legalTitle: string
  legalAnswer: string
  duties: typeof duties[Locale]
  timeline: typeof timeline[Locale]
  sources: typeof sources[Locale]
  offersTitle: string
  offers: { title: string; price: string; terms: string; usage: string; href: string; label: string }[]
  sitesTitle: string
  siteColumns: string[]
  sites: string[][]
  productsTitle: string
  products: ReturnType<typeof featuredProducts>
  checklistTitle: string
  checklist: { title: string; text: string }[]
  faqTitle: string
  faq: { q: string; a: string }[]
  finalTitle: string
}

const legalAnswer = {
  fr: "L’art. 36 OLT 3 impose d’organiser les premiers secours en fonction de chaque établissement. Il n’impose pas l’achat d’un défibrillateur à toutes les entreprises. Évaluez les besoins de votre site et adressez-vous à l’inspection cantonale compétente pour les exigences propres à votre activité.",
  de: "Art. 36 ArGV 3 verlangt eine dem Betrieb angepasste Erste Hilfe. Eine allgemeine Pflicht zur Anschaffung eines Defibrillators für sämtliche Betriebe gibt es nicht. Prüfen Sie den Bedarf Ihres Standorts. Bei branchenspezifischen Fragen hilft das zuständige kantonale Arbeitsinspektorat.",
}

const titles = {
  fr: "Défibrillateur pour entreprise | Obligation, achat et location",
  de: "Defibrillator für Betriebe | Pflicht, Kauf und Miete",
}
const descriptions = {
  fr: "Défibrillateur pour entreprise. Vérifiez les obligations de premiers secours, comparez achat et location et choisissez un DAE adapté à vos locaux.",
  de: "Defibrillator für Betriebe. Prüfen Sie die Erste-Hilfe-Pflichten, vergleichen Sie Kauf und Miete und finden Sie einen AED für Ihren Standort.",
}
const buyPrice = { fr: `Dès ${formatChfPrice(minPrice)} HT`, de: `Ab ${formatChfPrice(minPrice)} exkl. MwSt.` }
const rentPrice = { fr: `Dès ${rentalMonthlyChf[60]} CHF HT/mois`, de: `Ab CHF ${rentalMonthlyChf[60]} pro Monat exkl. MwSt.` }
const rentTerms = { fr: "Sur 60 mois, hors maintenance.", de: "Bei 60 Monaten Laufzeit, ohne Wartung." }

const fr: EnterpriseContent = {
  lang: "fr",
  canonical: swissHost + enterprisePagePath.fr,
  metaTitle: titles.fr, metaDescription: descriptions.fr, ogTitle: titles.fr, ogDescription: descriptions.fr,
  heroTitle: "Défibrillateur pour entreprise",
  heroSub: "Vérifiez ce que votre entreprise doit prévoir pour les premiers secours. Comparez l’achat et la location et choisissez un DAE adapté à vos bureaux, à votre atelier ou à plusieurs sites.",
  breadcrumbHome: "Accueil",
  formTitle: "Demander un devis",
  formSubtitle: "Conseil pour votre site et devis sans engagement.",
  formName: "Nom complet", formCompany: "Entreprise", formPhone: "Téléphone",
  formEmail: "E-mail professionnel", formNeed: "Votre projet",
  formChoices: ["Conseil sur le choix du DAE", "Achat", "Location", "Équipement de plusieurs sites"],
  formSubmit: "Recevoir mon devis", formLegal: "Vos coordonnées servent à répondre à votre demande.",
  formSubject: "Devis CardioPro Suisse — Défibrillateur entreprise (FR)",
  legalTitle: "Un défibrillateur est-il obligatoire en entreprise ?",
  legalAnswer: legalAnswer.fr,
  duties: duties.fr, timeline: timeline.fr, sources: sources.fr,
  offersTitle: "Acheter ou louer pour votre entreprise",
  offers: [
    { title: "Achat", price: buyPrice.fr, terms: "Vous êtes propriétaire de l’appareil.", usage: "À envisager pour un poste permanent. Prévoyez les consommables, l’entretien et les accessoires selon le modèle et le site.", href: pricePagePath.fr, label: `Comparer les ${count} références` },
    { title: "Location", price: rentPrice.fr, terms: rentTerms.fr, usage: "Huit durées de 1 à 60 mois. Comparez les mensualités et les conditions de remplacement des consommables dans le devis.", href: rentalPath.fr, label: "Voir les huit formules de location" },
  ],
  sitesTitle: "Quel équipement pour votre site ?",
  siteColumns: ["Type de site", "Points à vérifier", "Équipement à envisager"],
  sites: [
    ["Bureau ou PME", "Accès depuis les espaces occupés, visibilité et couverture des horaires.", "Un modèle compact à un point de passage repéré, selon les trajets réels."],
    ["Atelier, entrepôt ou industrie", "Zones isolées, équipes de nuit, poussière, humidité ou variations de température.", "Un DAE et une protection adaptés aux conditions de stockage. Vérifiez la couverture de chaque zone."],
    ["Chantier ou site temporaire", "Déplacement des équipes, accès des secours et durée du besoin.", "Une formule de location et un point de rangement défini dans le plan de secours du chantier."],
    ["Bâtiment à plusieurs étages ou multisite", "Temps de trajet, accès par badge, horaires différents et responsables par bâtiment.", "Répartissez le matériel après un test des trajets. Un suivi à distance peut faciliter la gestion des équipements."],
  ],
  productsTitle: "Trois modèles à comparer",
  products: featuredProducts("fr"),
  checklistTitle: "Préparer l’installation en quatre étapes",
  checklist: [
    { title: "Évaluer chaque site", text: "Repérez les zones occupées, les horaires, les dangers particuliers et les accès pour les secours." },
    { title: "Choisir l’emplacement", text: "Testez les trajets. Identifiez un emplacement visible et accessible pendant l’activité. Vérifiez les températures de stockage admises par le fabricant." },
    { title: "Informer et former", text: "Inscrivez le DAE dans le plan d’urgence, indiquez son emplacement aux équipes et prévoyez la formation des secouristes." },
    { title: "Organiser les contrôles", text: "Désignez un responsable, suivez les dates des électrodes et de la batterie et prévoyez la remise en service après utilisation." },
  ],
  faqTitle: "Questions des entreprises",
  faq: [
    { q: "Un défibrillateur est-il obligatoire sur le lieu de travail ?", a: legalAnswer.fr },
    { q: "Combien coûte un défibrillateur pour entreprise ?", a: `Les prix d’achat commencent à ${formatChfPrice(minPrice)} HT. La location commence ${rentalStartingPrice.fr}. Le devis détaille les accessoires et les prestations.` },
    { q: "Comment déterminer le nombre de DAE ?", a: "Examinez les zones occupées, les étages, les horaires et les accès. Testez le temps nécessaire pour rejoindre les différents secteurs et intégrer le DAE à l’intervention. Le plan de premiers secours guide la répartition." },
    { q: "Faut-il former les secouristes au DAE ?", a: "Le commentaire du SECO prévoit que la formation des secouristes couvre le maniement du DAE si l’entreprise en dispose. Informez aussi les équipes de l’emplacement du matériel et du plan d’urgence." },
    { q: "La maintenance est-elle incluse dans la location ?", a: "Les huit formules de location sont hors maintenance. Les électrodes et la batterie sont fournies à la livraison. Le devis précise leurs conditions de renouvellement." },
    { q: "Que change 2027 pour la formation ?", a: "La période transitoire pour dispenser les cours reconnus par le SRC selon les lignes directrices 2021 prend fin le 31 décembre 2026. Dès 2027, le référentiel de cours est celui des lignes directrices 2025." },
  ],
  finalTitle: "Un devis adapté à vos locaux et à vos équipes",
}

const de: EnterpriseContent = {
  lang: "de",
  canonical: swissHost + enterprisePagePath.de,
  metaTitle: titles.de, metaDescription: descriptions.de, ogTitle: titles.de, ogDescription: descriptions.de,
  heroTitle: "Defibrillator für Betriebe",
  heroSub: "Klären Sie, was Ihr Unternehmen für die Erste Hilfe vorsehen muss. Vergleichen Sie Kauf und Miete und wählen Sie einen passenden AED für Ihr Büro, Ihre Werkstatt oder mehrere Standorte.",
  breadcrumbHome: "Startseite",
  formTitle: "Offerte anfragen",
  formSubtitle: "Beratung für Ihren Standort und eine unverbindliche Offerte.",
  formName: "Vollständiger Name", formCompany: "Unternehmen", formPhone: "Telefon",
  formEmail: "Geschäftliche E-Mail", formNeed: "Ihr Vorhaben",
  formChoices: ["Beratung zur AED-Auswahl", "Kauf", "Miete", "Ausstattung mehrerer Standorte"],
  formSubmit: "Offerte erhalten", formLegal: "Wir verwenden Ihre Kontaktdaten zur Beantwortung Ihrer Anfrage.",
  formSubject: "Angebot CardioPro Schweiz — Defibrillator Betriebe (DE)",
  legalTitle: "Ist ein Defibrillator im Betrieb Pflicht?",
  legalAnswer: legalAnswer.de,
  duties: duties.de, timeline: timeline.de, sources: sources.de,
  offersTitle: "Kauf oder Miete für Ihren Betrieb",
  offers: [
    { title: "Kauf", price: buyPrice.de, terms: "Das Gerät gehört Ihrem Betrieb.", usage: "Geeignet für einen dauerhaften Standort. Planen Sie Verbrauchsmaterial, Wartung und Zubehör passend zum Gerät und Einsatzort ein.", href: pricePagePath.de, label: `${count} Modelle vergleichen` },
    { title: "Miete", price: rentPrice.de, terms: rentTerms.de, usage: "Acht Laufzeiten von 1 bis 60 Monaten. Vergleichen Sie die Monatsraten und die Bedingungen für den Ersatz des Verbrauchsmaterials in der Offerte.", href: rentalPath.de, label: "Die acht Mietlaufzeiten ansehen" },
  ],
  sitesTitle: "Welche Ausstattung passt zu Ihrem Standort?",
  siteColumns: ["Standort", "Was Sie prüfen sollten", "Mögliche Ausstattung"],
  sites: [
    ["Büro oder KMU", "Zugang von den belegten Bereichen, Sichtbarkeit und Abdeckung der Arbeitszeiten.", "Ein kompaktes Gerät an einem gut erkennbaren Durchgang, passend zu den tatsächlichen Wegen."],
    ["Werkstatt, Lager oder Industrie", "Abgelegene Bereiche, Nachtschichten, Staub, Feuchtigkeit oder Temperaturschwankungen.", "Ein AED mit geeignetem Schutz für die Lagerbedingungen. Prüfen Sie die Abdeckung aller Bereiche."],
    ["Baustelle oder temporärer Standort", "Wechselnde Einsatzorte, Zugang für Rettungsdienste und Dauer des Bedarfs.", "Eine passende Mietlaufzeit und ein im Rettungskonzept festgelegter Aufbewahrungsort."],
    ["Mehrere Stockwerke oder Standorte", "Laufwege, Zugangskarten, unterschiedliche Arbeitszeiten und Zuständigkeiten je Gebäude.", "Verteilen Sie die Geräte nach einer Überprüfung der Wege. Eine Fernüberwachung kann die Geräteverwaltung erleichtern."],
  ],
  productsTitle: "Drei Modelle im Vergleich",
  products: featuredProducts("de"),
  checklistTitle: "Installation in vier Schritten vorbereiten",
  checklist: [
    { title: "Jeden Standort beurteilen", text: "Ermitteln Sie die genutzten Bereiche, die Arbeitszeiten, besondere Gefährdungen und den Zugang für Rettungsdienste." },
    { title: "Aufstellungsort wählen", text: "Prüfen Sie die Wege. Wählen Sie einen sichtbaren, während der Betriebszeiten zugänglichen Ort. Beachten Sie die Lagerbedingungen des Herstellers." },
    { title: "Informieren und schulen", text: "Nehmen Sie den AED ins Notfallkonzept auf, informieren Sie die Teams über den Standort und planen Sie die Ausbildung der Ersthelfenden." },
    { title: "Kontrollen organisieren", text: "Bestimmen Sie eine verantwortliche Person, kontrollieren Sie die Fristen für Elektroden und Batterie und planen Sie die Wiederinbetriebnahme nach einem Einsatz." },
  ],
  faqTitle: "Häufige Fragen von Betrieben",
  faq: [
    { q: "Ist ein Defibrillator am Arbeitsplatz Pflicht?", a: legalAnswer.de },
    { q: "Was kostet ein Defibrillator für Betriebe?", a: `Der Kaufpreis beginnt bei ${formatChfPrice(minPrice)} exkl. MwSt. Die Miete beginnt ${rentalStartingPrice.de}. Zubehör und Leistungen sind in der Offerte aufgeführt.` },
    { q: "Wie viele AED braucht mein Betrieb?", a: "Prüfen Sie genutzte Bereiche, Stockwerke, Arbeitszeiten und Zugänge. Testen Sie, wie lange es dauert, die Bereiche zu erreichen und den AED beim Einsatz einzubeziehen. Das Erste-Hilfe-Konzept bestimmt die Verteilung." },
    { q: "Müssen Ersthelfende im Umgang mit dem AED geschult sein?", a: "Nach der SECO-Wegleitung gehört die Handhabung des AED zur Ausbildung der Ersthelfenden, wenn ein Gerät vorhanden ist. Informieren Sie auch die Teams über den Standort und das Notfallkonzept." },
    { q: "Ist die Wartung in der Miete inbegriffen?", a: "Die acht Mietlaufzeiten gelten ohne Wartung. Elektroden und Batterie sind bei Lieferung dabei. Die Ersatzbedingungen stehen in der Offerte." },
    { q: "Was ändert sich 2027 bei der Ausbildung?", a: "Die Übergangsfrist für die Durchführung SRC-anerkannter Kurse nach den Guidelines 2021 endet am 31. Dezember 2026. Ab 2027 gelten für diese Kurse die Guidelines 2025." },
  ],
  finalTitle: "Eine Offerte passend zu Ihren Räumen und Teams",
}

export const enterpriseContent: Record<Locale, EnterpriseContent> = { fr, de }

export function buildEnterpriseJsonLd(c: EnterpriseContent) {
  const isFr = c.lang === "fr"
  const breadcrumbId = `${c.canonical}#breadcrumb`
  const serviceId = `${c.canonical}#service`

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(c.lang),
      buildWebsiteSchema(),
      {
        "@type": "WebPage",
        "@id": `${c.canonical}#webpage`,
        url: c.canonical,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage: isFr ? "fr-CH" : "de-CH",
        datePublished: CONTENT_DATE_PUBLISHED,
        dateModified: enterpriseUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": serviceId },
        citation: c.sources.map(({ href }) => href),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: `${swissHost}/${c.lang}/` },
          { "@type": "ListItem", position: 2, name: c.heroTitle, item: c.canonical },
        ],
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: c.heroTitle,
        description: c.metaDescription,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "Switzerland" },
        audience: { "@type": "BusinessAudience", name: isFr ? "Entreprises" : "Betriebe" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.offersTitle,
          itemListElement: c.offers.map((offer, index) => ({
            "@type": "Offer",
            name: offer.title,
            url: swissHost + offer.href,
            price: index === 0 ? minPrice : rentalMonthlyChf[60],
            priceCurrency,
            description: `${offer.price}. ${offer.terms}`,
          })),
        },
      },
      buildFaqSchema(c.canonical, c.lang, c.faq),
    ],
  }
}
