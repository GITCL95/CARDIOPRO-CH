import type { Metadata } from "next"
import catalogue from "@/lib/accessory-products.json"
import { accessoryLabels, accessoryPaths, type AccessoryCategory } from "@/lib/accessory-paths"
import { swissHost } from "@/lib/device-paths"
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildWebsiteSchema, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/schema"
import type { Locale } from "@/lib/translations"

export const accessoryCatalogueDate = "2026-12-02"

type Localized = Record<Locale, string>

export interface AccessoryProduct {
  id: string
  name: Localized
  brand: string
  group: string
  compatibility?: Localized
  features?: string[]
  image: string
}

export const accessoryProducts: Record<AccessoryCategory, AccessoryProduct[]> = catalogue

export const groupLabels: Record<string, Localized> = {
  lithium: { fr: "Batteries lithium", de: "Lithiumbatterien" },
  combine: { fr: "Cartouches batterie + électrodes", de: "Kassetten mit Batterie und Elektroden" },
  cr123: { fr: "Piles CR123", de: "CR123-Batterien" },
  "9v": { fr: "Piles d’autotest 9 V", de: "9-V-Batterien für den Selbsttest" },
  adulte: { fr: "Adultes", de: "Erwachsene" },
  pedia: { fr: "Pédiatriques", de: "Kinder" },
  mixte: { fr: "Adultes et enfants", de: "Erwachsene und Kinder" },
  interieur: { fr: "Intérieur", de: "Innenbereich" },
  exterieur: { fr: "Extérieur", de: "Aussenbereich" },
  solaire: { fr: "Solaire", de: "Solarbetrieb" },
  mobile: { fr: "Modules de surveillance", de: "Überwachungsmodule" },
  support: { fr: "Supports muraux", de: "Wandhalterungen" },
}

export const featureLabels: Record<string, Localized> = {
  alarme: { fr: "Alarme", de: "Alarm" },
  gps: { fr: "GPS", de: "GPS" },
  sigfox: { fr: "Sigfox", de: "Sigfox" },
  ventile: { fr: "Ventilation et chauffage", de: "Lüftung und Heizung" },
  rcp: { fr: "Capteur RCP", de: "CPR-Feedback" },
  preconn: { fr: "Pré-connectées", de: "Vorangeschlossen" },
  rfid: { fr: "RFID", de: "RFID" },
}

interface AccessoryCopy {
  title: string
  description: string
  h1: string
  highlight: string
  guide: string
  comparison: [string, string, string][]
  faq: { q: string; a: string }[]
}

const content: Record<AccessoryCategory, { featured: string[]; fr: AccessoryCopy; de: AccessoryCopy }> = {
  batterie: {
    featured: ["philips-hs1-frx", "zoll-aed3", "heartsine-padpak-adulte"],
    fr: {
      title: "Batterie de défibrillateur compatible et devis | CardioPro",
      description: "Trouvez votre batterie de défibrillateur parmi 35 références. Comparez les batteries lithium, piles et cartouches Pad-Pak, puis demandez un devis.",
      h1: "Batterie de défibrillateur",
      highlight: "Trouvez la bonne référence",
      guide: "Quelle batterie choisir pour votre défibrillateur ?",
      comparison: [
        ["Batterie dédiée", "Remplacement du bloc d’alimentation", "Relevez la référence complète du DAE et celle inscrite sur la batterie."],
        ["Cartouche combinée", "Remplacement de la batterie et des électrodes ensemble", "Identifiez la version adulte ou pédiatrique du Pad-Pak."],
        ["Piles CR123 ou 9 V", "Lot de piles ou alimentation d’autotest", "Vérifiez le nombre, le type et le rôle des piles dans la notice."],
      ],
      faq: [
        { q: "Où trouver la référence de la batterie ?", a: "Relevez les indications sur l’étiquette de la batterie et le modèle exact du défibrillateur. Joignez ces informations à votre demande de devis." },
        { q: "Quand remplacer la batterie d’un DAE ?", a: "Suivez la date de remplacement, les alertes d’état et les consignes après usage indiquées par le fabricant du modèle concerné." },
        { q: "Qu’est-ce qu’une cartouche Pad-Pak ?", a: "Sur les HeartSine Samaritan compatibles, la cartouche Pad-Pak réunit la batterie et les électrodes. Le catalogue distingue les références adulte et pédiatrique." },
      ],
    },
    de: {
      title: "Defibrillator-Batterie finden und Offerte anfragen | CardioPro",
      description: "Finden Sie aus 35 Referenzen die passende Defibrillator-Batterie. Vergleichen Sie Lithiumbatterien, CR123-Batterien und Pad-Pak-Kassetten.",
      h1: "Defibrillator-Batterie",
      highlight: "Die passende Referenz finden",
      guide: "Welche Batterie passt zu Ihrem Defibrillator?",
      comparison: [
        ["Gerätespezifische Batterie", "Austausch der Stromversorgung", "Notieren Sie die genaue Modellbezeichnung und die Referenz auf der Batterie."],
        ["Kombikassette", "Batterie und Elektroden gemeinsam wechseln", "Prüfen Sie die Pad-Pak-Ausführung für Erwachsene oder Kinder."],
        ["CR123- oder 9-V-Batterien", "Batteriesatz oder Stromversorgung für den Selbsttest", "Prüfen Sie Anzahl, Typ und Verwendungszweck in der Anleitung."],
      ],
      faq: [
        { q: "Wo steht die Batteriereferenz?", a: "Notieren Sie die Referenz auf dem Etikett der Batterie und das genaue Defibrillatormodell. Geben Sie beides bei Ihrer Offertanfrage an." },
        { q: "Wann muss eine AED-Batterie gewechselt werden?", a: "Beachten Sie den vorgesehenen Wechseltermin, die Statusmeldungen und die Hinweise des Herstellers zum Austausch nach einem Einsatz." },
        { q: "Was ist eine Pad-Pak-Kassette?", a: "Bei kompatiblen HeartSine Samaritan Geräten enthält die Pad-Pak-Kassette die Batterie und die Elektroden. Im Katalog finden Sie Ausführungen für Erwachsene und Kinder." },
      ],
    },
  },
  electrodes: {
    featured: ["zoll-aed3-mixte", "philips-hs1-adulte", "mindray-mixte"],
    fr: {
      title: "Électrodes de défibrillateur compatibles et devis | CardioPro",
      description: "Comparez 49 références d’électrodes de défibrillateur pour adultes et enfants. Filtrez par marque, modèle et type, puis demandez un devis.",
      h1: "Électrodes de défibrillateur",
      highlight: "Trouvez les électrodes compatibles",
      guide: "Quel type d’électrodes choisir ?",
      comparison: [
        ["Adultes", "Un jeu prévu pour le mode adulte du DAE", "Vérifiez le modèle exact et le connecteur indiqué dans sa notice."],
        ["Pédiatriques", "Un jeu prévu pour l’usage pédiatrique du DAE", "Contrôlez les limites d’âge ou de poids et le mode spécifiés par le fabricant."],
        ["Adultes et enfants", "Un jeu commun pour les modèles compatibles", "Vérifiez si le passage au mode enfant nécessite un réglage, une clé ou un autre accessoire."],
      ],
      faq: [
        { q: "Les électrodes sont-elles compatibles avec tous les DAE ?", a: "La compatibilité dépend du modèle du DAE et de la référence des électrodes. Deux appareils d’une même marque peuvent utiliser des jeux différents." },
        { q: "Quand faut-il remplacer les électrodes ?", a: "Vérifiez la date imprimée sur le sachet et l’intégrité de l’emballage. Suivez la notice pour le remplacement après ouverture ou utilisation." },
        { q: "Comment vérifier si mon DAE accepte un jeu mixte ?", a: "Cherchez le modèle exact dans le catalogue. Vérifiez ensuite dans la notice le type de jeu autorisé et, le cas échéant, la manière d’activer le mode pédiatrique." },
      ],
    },
    de: {
      title: "Defibrillator-Elektroden passend zum AED | CardioPro",
      description: "Vergleichen Sie 49 Defibrillator-Elektroden für Erwachsene und Kinder. Filtern Sie nach Marke, Modell und Typ und fragen Sie eine Offerte an.",
      h1: "Defibrillator-Elektroden",
      highlight: "Passend zu Ihrem AED",
      guide: "Welche Elektroden passen zu Ihrem Einsatz?",
      comparison: [
        ["Erwachsene", "Elektrodensatz für den Erwachsenenmodus des AED", "Prüfen Sie das genaue Modell und den Anschluss gemäss Bedienungsanleitung."],
        ["Kinder", "Elektrodensatz für die pädiatrische Anwendung", "Beachten Sie die Herstellerangaben zu Alter, Gewicht und Gerätemodus."],
        ["Erwachsene und Kinder", "Gemeinsamer Satz für kompatible Geräte", "Prüfen Sie, ob der Kindermodus eine Einstellung, einen Schlüssel oder weiteres Zubehör erfordert."],
      ],
      faq: [
        { q: "Passen dieselben Elektroden zu allen AED?", a: "Die Kompatibilität hängt vom AED-Modell und der Elektrodenreferenz ab. Zwei Geräte derselben Marke können unterschiedliche Sätze benötigen." },
        { q: "Wann sollten Elektroden ersetzt werden?", a: "Prüfen Sie das Datum auf der Verpackung und achten Sie darauf, dass die Verpackung intakt ist. Folgen Sie nach dem Öffnen oder Verwenden den Herstellerhinweisen." },
        { q: "Wie prüfe ich, ob mein AED Universal-Elektroden unterstützt?", a: "Suchen Sie das genaue Modell im Katalog. Prüfen Sie in der Anleitung den zulässigen Elektrodensatz und gegebenenfalls die Aktivierung des Kindermodus." },
      ],
    },
  },
  armoire: {
    featured: ["aivia-200-w", "sdns-e30", "arky-vert"],
    fr: {
      title: "Armoire de défibrillateur intérieure et extérieure | CardioPro",
      description: "Comparez 26 armoires, supports muraux et modules pour défibrillateur. Filtrez les modèles intérieurs, extérieurs, chauffés et solaires.",
      h1: "Armoire de défibrillateur",
      highlight: "Intérieur, extérieur ou solaire",
      guide: "Quel rangement choisir pour votre DAE ?",
      comparison: [
        ["Intérieur", "Hall, couloir ou espace abrité", "Vérifiez l’espace disponible, la présence éventuelle d’une sacoche et le besoin d’une alarme."],
        ["Extérieur", "Entrée, façade ou zone exposée", "Vérifiez les températures de stockage du DAE, la protection du coffret et son alimentation."],
        ["Solaire", "Site sans alimentation électrique à proximité", "Étudiez l’ensoleillement du site et les conditions de pose et d’entretien."],
        ["Support mural ou module", "Maintien du DAE en intérieur ou suivi à distance", "Vérifiez la fixation, la compatibilité du DAE ou celle du boîtier avec le module."],
      ],
      faq: [
        { q: "Faut-il une armoire chauffée pour un DAE extérieur ?", a: "Cela dépend de la température au point de pose et de la plage de stockage prescrite par le fabricant du DAE et de ses consommables. Vérifiez aussi l’alimentation nécessaire au coffret." },
        { q: "Les armoires sont-elles vendues avec le défibrillateur ?", a: "Les références de cette page correspondent à des armoires, supports ou modules. Demandez une offre groupée si vous avez également besoin du défibrillateur." },
        { q: "Comment vérifier l’encombrement avant la pose ?", a: "Mesurez le DAE avec sa sacoche le cas échéant. Vérifiez les dimensions intérieures du coffret et prévoyez l’espace nécessaire à l’ouverture." },
      ],
    },
    de: {
      title: "Defibrillator-Wandschrank für innen und aussen | CardioPro",
      description: "Vergleichen Sie 26 Wandschränke, Halterungen und Module für Ihren AED. Filtern Sie nach Innenbereich, Aussenbereich, Heizung oder Solar.",
      h1: "Defibrillator-Wandschrank",
      highlight: "Für innen, aussen oder mit Solar",
      guide: "Welche Aufbewahrung passt zu Ihrem AED?",
      comparison: [
        ["Innenbereich", "Eingangshalle, Korridor oder geschützter Raum", "Prüfen Sie Platzbedarf, eine allfällige Tragetasche und den Bedarf für einen Alarm."],
        ["Aussenbereich", "Eingang, Fassade oder wetterexponierter Standort", "Prüfen Sie die Lagertemperatur des AED, den Schutzgrad und die Stromversorgung des Schranks."],
        ["Solarbetrieb", "Standort ohne nahe Stromversorgung", "Prüfen Sie die Sonneneinstrahlung sowie die Vorgaben für Montage und Wartung."],
        ["Wandhalterung oder Modul", "Aufbewahrung im Innenraum oder Fernüberwachung", "Prüfen Sie Befestigung und Kompatibilität von Gerät, Schrank und Modul."],
      ],
      faq: [
        { q: "Braucht ein AED im Freien einen beheizten Schrank?", a: "Das hängt von der Temperatur am Standort und vom zulässigen Lagerbereich des AED und seiner Verbrauchsmaterialien ab. Prüfen Sie auch die Stromversorgung für den Schrank." },
        { q: "Ist der Defibrillator beim Wandschrank inbegriffen?", a: "Auf dieser Seite finden Sie Wandschränke, Halterungen und Module. Fragen Sie nach einem Komplettangebot, wenn Sie auch einen Defibrillator benötigen." },
        { q: "Was muss ich vor der Montage ausmessen?", a: "Messen Sie den AED gegebenenfalls mit Tragetasche. Vergleichen Sie die Innenmasse des Schranks und berücksichtigen Sie den Platz zum Öffnen der Tür." },
      ],
    },
  },
}

export function accessoryContent(category: AccessoryCategory, lang: Locale) {
  const { featured, [lang]: copy } = content[category]
  const path = accessoryPaths[category]
  return {
    ...copy, featured,
    lang, category,
    canonical: swissHost + path[lang],
    crumb: accessoryLabels[category][lang],
    breadcrumbHome: lang === "fr" ? "Accueil" : "Startseite",
    products: accessoryProducts[category],
  }
}

export type AccessoryContent = ReturnType<typeof accessoryContent>

export function accessoryMetadata(category: AccessoryCategory, lang: Locale): Metadata {
  const c = accessoryContent(category, lang)
  const path = accessoryPaths[category]
  const image = c.products.find(({ id }) => id === c.featured[0])!.image
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: {
      canonical: c.canonical,
      languages: { "fr-CH": swissHost + path.fr, "de-CH": swissHost + path.de, "x-default": swissHost + path.fr },
    },
    openGraph: {
      type: "website", url: c.canonical, title: c.title, description: c.description,
      locale: lang === "fr" ? "fr_CH" : "de_CH",
      images: [{ url: swissHost + image, alt: c.h1 }],
    },
  }
}

export function accessorySchema(c: AccessoryContent) {
  const lang = c.lang === "fr" ? "fr-CH" : "de-CH"
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteSchema(),
      buildOrganizationSchema(c.lang),
      {
        "@type": "CollectionPage",
        "@id": c.canonical + "#webpage",
        url: c.canonical,
        name: c.title,
        description: c.description,
        inLanguage: lang,
        datePublished: accessoryCatalogueDate,
        dateModified: accessoryCatalogueDate,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        breadcrumb: { "@id": c.canonical + "#breadcrumb" },
        mainEntity: { "@id": c.canonical + "#catalogue" },
      },
      buildBreadcrumbSchema(c.canonical, c.breadcrumbHome, c.crumb, c.lang),
      {
        "@type": "ItemList",
        "@id": c.canonical + "#catalogue",
        numberOfItems: c.products.length,
        itemListElement: c.products.map(({ id, name, brand, image }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            "@id": c.canonical + "#reference-" + id,
            name: name[c.lang],
            brand: { "@type": "Brand", name: brand },
            image: swissHost + image,
          },
        })),
      },
      buildFaqSchema(c.canonical, c.lang, c.faq),
    ],
  }
}
