import type { Metadata } from "next"
import { devicePath, maintenancePagePath, pricePagePath, swissHost } from "@/lib/device-paths"
import { pricingContent } from "@/lib/pricing"
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildWebsiteSchema, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/schema"
import type { QuoteFormContent } from "@/components/shared/QuoteModal"
import type { Locale } from "@/lib/translations"

export const maintenanceUpdated = "2026-12-02"

type Reference = { label: string; href: string }
type Row = { area: string; check: string; response: string }
type Card = { title: string; text: string }

interface SiteMaintenance extends QuoteFormContent {
  title: string
  description: string
  homeLabel: string
  breadcrumb: string
  heading: string
  heroText: string
  formTitle: string
  formModel: string
  formLocation: string
  formReason: string
  formReasonPlaceholder: string
  checkTitle: string
  checkIntro: string
  columns: [string, string, string]
  checks: Row[]
  serviceTitle: string
  services: Card[]
  rentalNote: string
  brandsTitle: string
  brandsIntro: string
  legalTitle: string
  legalText: string
  legalUpdate: string
  sources: Reference[]
  prepareTitle: string
  prepare: Card[]
  faqTitle: string
  faq: { q: string; a: string }[]
  finalTitle: string
  finalText: string
  related: Reference[]
}

const swissmedicFr = "https://www.swissmedic.ch/dam/swissmedic/fr/dokumente/medizinprodukte/mep_urr/in615_30_836d_mb_einzelheiten_instandhaltung_mep_durch_dritte.pdf.download.pdf/IN615_30_836f_MB_Precisions_maintenance_par_des_tiers.pdf#page=5"
const swissmedicDe = "https://www.swissmedic.ch/dam/swissmedic/de/dokumente/medizinprodukte/mep_urr/in615_30_836d_mb_einzelheiten_instandhaltung_mep_durch_dritte.pdf.download.pdf/IN615_30_836d_MB_Einzelheiten_Unterhalt_durch_dritte.pdf#page=5"

export const maintenanceContent: Record<Locale, SiteMaintenance> = {
  fr: {
    lang: "fr",
    canonical: swissHost + maintenancePagePath.fr,
    title: "Maintenance de défibrillateur | Contrôles et devis",
    description: "Maintenance de défibrillateur pour entreprises et établissements. Contrôle du DAE, suivi des électrodes et de la batterie, devis selon votre modèle.",
    homeLabel: "Accueil", breadcrumb: "Maintenance",
    heading: "Maintenance de défibrillateur",
    heroText: "Un appareil à contrôler, des électrodes qui arrivent à échéance ou un parc à suivre ? Indiquez-nous vos modèles. Nous définissons avec vous les contrôles, les remplacements et le suivi à prévoir selon la notice de chaque DAE.",
    formTitle: "Demander un devis de maintenance",
    formSubtitle: "Décrivez le besoin et le lieu d’intervention. Un conseiller vous recontacte.",
    formName: "Nom", formPhone: "Téléphone", formEmail: "E-mail", formModel: "Marque, modèle et nombre d’appareils", formLocation: "Lieu d’intervention",
    formReason: "Votre besoin (facultatif)", formReasonPlaceholder: "Choisir un besoin",
    formSubmit: "Demander un devis gratuit",
    formLegal: "Vos coordonnées servent à vous répondre. Indiquez seulement les informations relatives aux appareils.",
    formSubject: "Devis CardioPro Suisse — Maintenance de défibrillateur (FR)",
    checkTitle: "Les contrôles à prévoir sur votre DAE",
    checkIntro: "Utilisez ce tableau pour préparer l’entretien. La fréquence et les opérations techniques dépendent de la notice du fabricant, du modèle et des conditions d’utilisation.",
    columns: ["Point de contrôle", "Ce qu’il faut vérifier", "Quand agir"],
    checks: [
      { area: "État et autotests", check: "Lisez le témoin et les éventuels messages selon la notice. Vérifiez l’absence de dégâts visibles.", response: "En cas d’alerte, appliquez les consignes du fabricant et faites contrôler l’appareil." },
      { area: "Électrodes", check: "Vérifiez la référence, la date de péremption et l’intégrité de l’emballage. Confirmez la connexion si le modèle l’exige.", response: "Remplacez les électrodes utilisées, périmées ou détériorées par des consommables compatibles." },
      { area: "Batterie ou cartouche", check: "Contrôlez le statut et l’échéance de la batterie. Certains DAE combinent batterie et électrodes dans une cartouche.", response: "Suivez les critères de remplacement de la notice. Surveillez notamment les alertes de batterie." },
      { area: "Armoire et accès", check: "Vérifiez l’accès au DAE, la signalétique et les conditions de stockage. Contrôlez l’alarme ou le chauffage si l’armoire en est équipée.", response: "Corrigez un accès bloqué ou une condition de stockage inadaptée." },
      { area: "Appareil connecté", check: "Vérifiez que les alertes arrivent au bon contact et que la connexion remonte bien l’état de l’appareil.", response: "En cas d’alerte, appliquez les démarches de contrôle prévues pour le modèle." },
      { area: "Tests techniques", check: "Identifiez les essais, les mises à jour et les vérifications techniques prescrits pour la référence.", response: "Confiez ces opérations à un intervenant qualifié selon les instructions du fabricant." },
      { area: "Suivi des contrôles", check: "Notez la date, le numéro de série, le résultat des vérifications et les consommables remplacés.", response: "Programmez le prochain contrôle et conservez les documents utiles à votre suivi." },
    ],
    serviceTitle: "Quelle intervention demander ?",
    services: [
      { title: "Entretien périodique", text: "Pour un appareil en service. Le devis précise les contrôles, la fréquence, les modalités d’intervention et les consommables compris." },
      { title: "Panne ou remise en service", text: "Pour un voyant d’alerte, un appareil utilisé ou un défaut visible. Donnez le modèle, le message affiché et la situation pour définir la prise en charge." },
      { title: "Suivi d’un parc de DAE", text: "Pour plusieurs appareils ou sites. Préparez l’inventaire et les échéances afin de bâtir un suivi appareil par appareil." },
    ],
    rentalNote: "Les formules de location sont hors maintenance. Si votre appareil est loué, indiquez-le dans votre demande pour chiffrer le service séparément.",
    brandsTitle: "Partez de la référence de votre appareil",
    brandsIntro: "Retrouvez la fiche de votre appareil dans le catalogue. Pour une autre référence, transmettez la marque et le modèle. Nous confirmerons la prise en charge au devis.",
    legalTitle: "Maintenance des DAE et cadre suisse",
    legalText: "L’art. 71 ODim demande aux utilisateurs professionnels de veiller à la réalisation de la maintenance et de ses tests. Elle doit suivre les instructions du fabricant et être documentée de manière appropriée. Lorsque les opérations sont confiées à un tiers, l’utilisateur professionnel reste responsable de veiller à ce qu’elles se déroulent conformément aux prescriptions.",
    legalUpdate: "Dans son aide-mémoire du 28 juillet 2026, Swissmedic rappelle de clarifier les opérations autorisées par le fabricant et les qualifications nécessaires avant de mandater un prestataire.",
    sources: [
      { label: "Fedlex · art. 71 ODim", href: "https://www.fedlex.admin.ch/eli/cc/2020/552/fr#art_71" },
      { label: "Swissmedic · maintenance par des tiers", href: swissmedicFr },
      { label: "Suva · recommandations sur les DAE", href: "https://www.suva.ch/fr-ch/prevention/regles-vitales-et-dispositions/directive-msst/recommandation-achat-utilisation-defibrillateurs" },
    ],
    prepareTitle: "Préparer votre demande en trois étapes",
    prepare: [
      { title: "Identifier l’appareil", text: "Relevez la marque, le modèle, le nombre d’appareils et, si disponible, le numéro de série." },
      { title: "Préciser l’état et le lieu", text: "Indiquez le site, le statut du témoin, les dates des consommables et la date du dernier contrôle." },
      { title: "Valider le périmètre du devis", text: "Vérifiez les opérations, le délai, les pièces prévues et les documents remis après intervention." },
    ],
    faqTitle: "Questions sur l’entretien d’un défibrillateur",
    faq: [
      { q: "À quelle fréquence faut-il contrôler un défibrillateur ?", a: "La périodicité dépend du fabricant et du modèle. La notice précise les vérifications, les alertes et les situations qui nécessitent une intervention. Planifiez les contrôles selon l’appareil et son environnement." },
      { q: "Que faire après avoir utilisé un DAE ?", a: "Suivez la procédure de remise en service du fabricant. Faites remplacer les électrodes utilisées et vérifier l’état de la batterie ou de la cartouche. Confirmez l’état opérationnel de l’appareil avant de le remettre à disposition." },
      { q: "Les autotests suffisent-ils pour l’entretien ?", a: "Lisez les résultats d’autotest selon la notice. Les contrôles visuels, les dates de péremption et l’accessibilité restent à vérifier. Pour un appareil connecté, définissez aussi qui reçoit et traite les alertes." },
      { q: "Combien coûte la maintenance d’un défibrillateur ?", a: "Le devis dépend du modèle, du nombre d’appareils, du lieu et des opérations à réaliser. Il précise les consommables à remplacer, les prestations et les modalités d’intervention." },
      { q: "La maintenance est-elle comprise dans la location ?", a: "Les formules de location CardioPro sont hors maintenance. Précisez que l’appareil est loué afin que le service de maintenance soit chiffré séparément." },
    ],
    finalTitle: "Faites le point sur votre défibrillateur",
    finalText: "Envoyez le modèle et le besoin. Nous vous aiderons à définir les contrôles et les prestations à chiffrer.",
    related: [
      { label: "Comparer les prix des défibrillateurs", href: pricePagePath.fr },
      { label: "Voir les formules de location", href: "/fr/location-defibrillateur/" },
      { label: "Équiper une entreprise", href: "/fr/defibrillateur-entreprise/" },
    ],
  },
  de: {
    lang: "de",
    canonical: swissHost + maintenancePagePath.de,
    title: "Defibrillator-Wartung | Kontrollen und Offerte",
    description: "Defibrillator-Wartung für Betriebe und Einrichtungen. AED-Kontrolle, Prüfung von Elektroden und Batterie sowie eine Offerte für Ihr Modell.",
    homeLabel: "Startseite", breadcrumb: "Wartung",
    heading: "Wartung für Ihren Defibrillator",
    heroText: "Steht eine Kontrolle an, laufen Elektroden ab oder betreuen Sie mehrere Geräte? Nennen Sie uns Ihre Modelle. Wir klären mit Ihnen die Kontrollen, den Ersatz und die Betreuung gemäss Anleitung des jeweiligen AED.",
    formTitle: "Offerte für die Wartung anfragen",
    formSubtitle: "Beschreiben Sie den Bedarf und den Standort. Wir melden uns bei Ihnen.",
    formName: "Name", formPhone: "Telefon", formEmail: "E-Mail", formModel: "Marke, Modell und Anzahl Geräte", formLocation: "Standort",
    formReason: "Ihr Bedarf (optional)", formReasonPlaceholder: "Bedarf auswählen",
    formSubmit: "Kostenlose Offerte anfragen",
    formLegal: "Wir nutzen Ihre Kontaktdaten für die Antwort. Geben Sie nur Angaben zu den Geräten an.",
    formSubject: "Offerte CardioPro Schweiz — Defibrillator-Wartung (DE)",
    checkTitle: "Diese Kontrollen sollten Sie für Ihren AED einplanen",
    checkIntro: "Nutzen Sie diese Tabelle zur Vorbereitung. Häufigkeit und technische Arbeiten richten sich nach der Herstelleranleitung, dem Modell und den Einsatzbedingungen.",
    columns: ["Prüfpunkt", "Was Sie prüfen", "Wann Sie handeln sollten"],
    checks: [
      { area: "Status und Selbsttests", check: "Lesen Sie die Anzeige und allfällige Meldungen gemäss Anleitung. Prüfen Sie das Gerät auf sichtbare Schäden.", response: "Befolgen Sie bei einer Warnung die Herstelleranweisungen und lassen Sie das Gerät prüfen." },
      { area: "Elektroden", check: "Prüfen Sie Artikel, Ablaufdatum und unversehrte Verpackung. Kontrollieren Sie die Verbindung, falls das Modell dies vorsieht.", response: "Ersetzen Sie benutzte, abgelaufene oder beschädigte Elektroden durch passendes Verbrauchsmaterial." },
      { area: "Batterie oder Kassette", check: "Prüfen Sie Batteriestatus und Frist. Manche AED kombinieren Batterie und Elektroden in einer Kassette.", response: "Halten Sie sich an die Austauschvorgaben der Anleitung und beachten Sie Batteriewarnungen." },
      { area: "Schrank und Zugang", check: "Prüfen Sie Zugang, Kennzeichnung und Lagerbedingungen. Kontrollieren Sie Alarm oder Heizung, falls der Schrank damit ausgestattet ist.", response: "Beheben Sie Hindernisse beim Zugang oder ungeeignete Lagerbedingungen." },
      { area: "Vernetzter AED", check: "Prüfen Sie, ob die Warnungen die zuständige Person erreichen und der Gerätestatus korrekt übertragen wird.", response: "Halten Sie sich bei einer Warnung an die für das Modell vorgesehenen Kontrollen." },
      { area: "Technische Prüfungen", check: "Klären Sie, welche Tests, Aktualisierungen und technischen Prüfungen für den Artikel vorgeschrieben sind.", response: "Beauftragen Sie für diese Arbeiten eine qualifizierte Fachperson gemäss Herstelleranweisungen." },
      { area: "Kontrollen dokumentieren", check: "Notieren Sie Datum, Seriennummer, Ergebnisse und ersetztes Verbrauchsmaterial.", response: "Planen Sie die nächste Kontrolle und bewahren Sie die nötigen Unterlagen auf." },
    ],
    serviceTitle: "Welche Leistung brauchen Sie?",
    services: [
      { title: "Regelmässige Wartung", text: "Für ein Gerät im Betrieb. Die Offerte nennt Kontrollen, Intervalle, Ablauf und enthaltenes Verbrauchsmaterial." },
      { title: "Störung oder Wiederinbetriebnahme", text: "Bei einer Warnanzeige, nach einem Einsatz oder bei einem sichtbaren Defekt. Nennen Sie das Modell, die Meldung und die Situation." },
      { title: "Betreuung mehrerer AED", text: "Für mehrere Geräte oder Standorte. Mit einem Inventar und den Fristen lässt sich die Betreuung pro Gerät planen." },
    ],
    rentalNote: "Die Mietangebote gelten ohne Wartung. Geben Sie bei einem Mietgerät an, dass es gemietet ist, damit wir die Wartung separat offerieren können.",
    brandsTitle: "Die genaue Modellbezeichnung hilft",
    brandsIntro: "Rufen Sie Ihr Modell im Katalog auf. Bei anderen Geräten senden Sie uns Marke und Bezeichnung. Die Offerte bestätigt, welche Geräte betreut werden können.",
    legalTitle: "AED-Wartung und Vorgaben in der Schweiz",
    legalText: "Nach Art. 71 MepV sorgen Fachanwenderinnen und Fachanwender dafür, dass Instandhaltung und Prüfungen durchgeführt werden. Die Arbeiten richten sich nach den Herstelleranweisungen und werden angemessen dokumentiert. Bei einer Vergabe an Dritte bleibt die Verantwortung für die vorschriftsgemässe Durchführung bei den Fachanwenderinnen und Fachanwendern.",
    legalUpdate: "Im Merkblatt vom 28. Juli 2026 weist Swissmedic darauf hin, vor der Beauftragung die vom Hersteller zugelassenen Arbeiten und die erforderliche Qualifikation zu klären.",
    sources: [
      { label: "Fedlex · Art. 71 MepV", href: "https://www.fedlex.admin.ch/eli/cc/2020/552/de#art_71" },
      { label: "Swissmedic · Instandhaltung durch Dritte", href: swissmedicDe },
      { label: "Suva · Empfehlungen zu AED", href: "https://www.suva.ch/de-ch/praevention/lebenswichtige-regeln-und-bestimmungen/asa-richtlinie/empfehlung-kauf-einsatz-defibrillatoren" },
    ],
    prepareTitle: "In drei Schritten zur Anfrage",
    prepare: [
      { title: "Gerät identifizieren", text: "Notieren Sie Marke, Modell, Anzahl Geräte und wenn vorhanden die Seriennummer." },
      { title: "Zustand und Standort nennen", text: "Geben Sie Standort, Statusanzeige, Ablauffristen und das Datum der letzten Kontrolle an." },
      { title: "Leistungsumfang prüfen", text: "Prüfen Sie Arbeiten, Frist, vorgesehene Teile und die Unterlagen, die Sie nach der Wartung erhalten." },
    ],
    faqTitle: "Fragen zur Wartung Ihres Defibrillators",
    faq: [
      { q: "Wie oft muss ein Defibrillator kontrolliert werden?", a: "Die Intervalle hängen von Hersteller und Modell ab. Die Anleitung nennt Prüfungen, Warnanzeigen und Situationen, die ein Eingreifen erfordern. Planen Sie die Kontrollen für das Gerät und seinen Standort." },
      { q: "Was ist nach einem AED-Einsatz zu tun?", a: "Befolgen Sie die Herstelleranweisungen zur Wiederinbetriebnahme. Lassen Sie benutzte Elektroden ersetzen und die Batterie oder Kassette prüfen. Bestätigen Sie die Einsatzbereitschaft, bevor Sie das Gerät wieder bereitstellen." },
      { q: "Reichen die Selbsttests für die Wartung aus?", a: "Lesen Sie die Selbsttestergebnisse gemäss Anleitung. Prüfen Sie auch sichtbare Schäden, Ablaufdaten und den Zugang. Bei vernetzten Geräten braucht es eine zuständige Person für die Warnmeldungen." },
      { q: "Was kostet die Wartung eines Defibrillators?", a: "Die Offerte hängt von Modell, Anzahl Geräten, Standort und nötigen Arbeiten ab. Sie nennt das zu ersetzende Verbrauchsmaterial, die Leistungen und den Ablauf." },
      { q: "Ist die Wartung in der Miete enthalten?", a: "Die Mietangebote von CardioPro gelten ohne Wartung. Geben Sie ein Mietgerät als solches an, damit die Wartung separat offeriert wird." },
    ],
    finalTitle: "Klären Sie den Wartungsbedarf Ihres AED",
    finalText: "Senden Sie das Modell und Ihren Bedarf. Wir helfen Ihnen, die notwendigen Kontrollen und Leistungen zu bestimmen.",
    related: [
      { label: "Defibrillator-Preise vergleichen", href: pricePagePath.de },
      { label: "Mietlaufzeiten ansehen", href: "/de/defibrillator-mieten/" },
      { label: "Einen Betrieb ausrüsten", href: "/de/defibrillator-betriebe/" },
    ],
  },
}

const featuredIds = ["heartsine-360p", "zoll-aed-3", "fred-pa-1", "reanibex-100"]

export function maintenanceModels(lang: Locale) {
  return featuredIds.map((id) => {
    const product = pricingContent[lang].products.find((item) => item.id === id)
    if (!product) throw new Error("Missing Swiss maintenance example: " + id)
    return { label: product.model, brand: product.brand, image: product.image, href: devicePath(id, lang) }
  })
}

export function maintenanceMetadata(lang: Locale): Metadata {
  const c = maintenanceContent[lang]
  const fr = swissHost + maintenancePagePath.fr
  const de = swissHost + maintenancePagePath.de
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: { canonical: c.canonical, languages: { "fr-CH": fr, "de-CH": de, "x-default": fr } },
    openGraph: {
      title: c.title, description: c.description, url: c.canonical, type: "website",
      locale: lang === "fr" ? "fr_CH" : "de_CH",
      images: [{ url: swissHost + "/images/og-cardiopro-ch.jpg" }],
    },
  }
}

export function buildMaintenanceJsonLd(c: SiteMaintenance) {
  const breadcrumb = buildBreadcrumbSchema(c.canonical, c.homeLabel, c.breadcrumb, c.lang)
  const serviceId = c.canonical + "#service"
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(c.lang), buildWebsiteSchema(),
      {
        "@type": "WebPage", "@id": c.canonical + "#webpage",
        url: c.canonical, name: c.title, description: c.description, inLanguage: c.lang + "-CH",
        datePublished: maintenanceUpdated, dateModified: maintenanceUpdated,
        isPartOf: { "@id": WEBSITE_ID }, breadcrumb: { "@id": breadcrumb["@id"] },
        mainEntity: { "@id": serviceId }, citation: c.sources.map(({ href }) => href),
      },
      breadcrumb,
      {
        "@type": "Service", "@id": serviceId,
        name: c.heading, description: c.description, url: c.canonical,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "Switzerland" },
      },
      buildFaqSchema(c.canonical, c.lang, c.faq),
    ],
  }
}
