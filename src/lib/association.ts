import { devicePath, pricePagePath, swissHost } from "@/lib/device-paths"
import { formatChfPrice, priceCurrency, pricingContent } from "@/lib/pricing"
import { pricingRangeChf } from "@/lib/pricing-products"
import { rentalMonthlyChf } from "@/lib/rental-rates"
import { buildFaqSchema, buildOrganizationSchema, buildWebsiteSchema, CONTENT_DATE_PUBLISHED, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/schema"
import type { QuoteFormContent } from "@/components/shared/QuoteModal"
import type { Locale } from "@/lib/translations"

export const associationPagePath = {
  fr: "/fr/defibrillateur-association/",
  de: "/de/defibrillator-vereine/",
} as const

export const associationUpdated = "2026-12-02"

const rentalPath = { fr: "/fr/location-defibrillateur/", de: "/de/defibrillator-mieten/" }
const { minPrice } = pricingRangeChf
const buyPrice = formatChfPrice(minPrice)

type Source = { label: string; href: string }
type Row = { label: string; detail: string; action: string; source?: Source; badge?: { label: string; tone: "green" | "amber" | "blue" } }
type Guide = { title: string; columns: [string, string, string]; rows: Row[] }
type Milestone = { date: string; title: string; text: string; sources: Source[] }
type Offer = { title: string; price: string; terms: string; text: string; href: string; linkLabel: string }

const rules = {
  fr: [
    { label: "Club employeur", detail: "L’art. 36 OLT 3 impose des moyens de premiers secours adaptés aux risques, à la taille et à l’emplacement des locaux de travail. Ils doivent être accessibles et signalés.", action: "Pour un club soumis à la loi sur le travail, évaluez les besoins avec le responsable sécurité ou l’inspection cantonale du travail.", source: { label: "SECO · art. 36 OLT 3", href: "https://www.seco.admin.ch/dam/fr/sd-web/RGhNMVfJ3hM2/ArGV3-Artikel-36-SECO-AB-2024-FR.pdf" } },
    { label: "Compétition UEFA", detail: "Le règlement médical de l’UEFA exige un défibrillateur au bord du terrain les jours de match pour les compétitions couvertes.", action: "Vérifiez le règlement médical de votre compétition et les consignes de l’organisateur.", source: { label: "UEFA · annexe B.1", href: "https://documents.uefa.com/r/suImvqJRvmKAZT4o7JV_jw/pti30tQiSyOcl1qq0qP4TQ" } },
    { label: "Salle ou terrain partagé", detail: "Si le propriétaire met un DAE à disposition, son accès peut dépendre des horaires et du règlement du site. La Suva recommande d’évaluer l’intérêt d’un DAE notamment pour les grandes manifestations sportives.", action: "Vérifiez l’emplacement, les horaires et la répartition des responsabilités avec l’exploitant.", source: { label: "Suva · achat et utilisation d’un DAE", href: "https://www.suva.ch/fr-ch/prevention/regles-vitales-et-dispositions/directive-msst/recommandation-achat-utilisation-defibrillateurs" } },
  ],
  de: [
    { label: "Verein als Arbeitgeber", detail: "Art. 36 ArGV 3 verlangt Erste-Hilfe-Mittel, die den Gefahren, der Grösse und der Lage der Arbeitsräume entsprechen. Sie müssen zugänglich und gekennzeichnet sein.", action: "Untersteht der Verein dem Arbeitsgesetz, klären Sie den Bedarf mit der Sicherheitsverantwortung oder dem kantonalen Arbeitsinspektorat.", source: { label: "SECO · Art. 36 ArGV 3", href: "https://www.seco.admin.ch/dam/de/sd-web/RGhNMVfJ3hM2/ArGV3-Artikel-36-SECO-AB-2024-DE.pdf" } },
    { label: "UEFA-Wettbewerb", detail: "Das Medizinische Reglement der UEFA verlangt an Spieltagen bei den erfassten Wettbewerben einen Defibrillator am Spielfeldrand.", action: "Prüfen Sie das Medizinische Reglement Ihres Wettbewerbs und die Vorgaben des Veranstalters.", source: { label: "UEFA · Anhang B.1", href: "https://documents.uefa.com/r/suImvqJRvmKAZT4o7JV_jw/pti30tQiSyOcl1qq0qP4TQ" } },
    { label: "Gemeinsam genutzte Anlage", detail: "Stellt die Eigentümerschaft einen AED bereit, kann der Zugang von den Öffnungszeiten und der Hausordnung abhängen. Die Suva empfiehlt, den Bedarf insbesondere bei grossen Sportveranstaltungen zu prüfen.", action: "Klären Sie Standort, Zugangszeiten und Zuständigkeiten mit dem Anlagenbetreiber.", source: { label: "Suva · Kauf und Einsatz eines AED", href: "https://www.suva.ch/de-ch/praevention/lebenswichtige-regeln-und-bestimmungen/asa-richtlinie/empfehlung-kauf-einsatz-defibrillatoren" } },
  ],
} satisfies Record<Locale, Row[]>

const uefaUpdate = "https://www.uefa.com/news-media/news/02a7-21019fbc9b8c-91671eacf548-1000--uefa-launches-medical-handover-protocol-to-strengthen-player/"
const updates = {
  fr: [
    { date: "2026 → 2027", title: "Standard Swiss Olympic", text: "Swiss Olympic publie des listes de contrôle distinctes pour les clubs avec ou sans contributions fédérales. Les anciennes listes sont valables jusqu’au 31 décembre 2026. Les exigences du standard portent sur la gouvernance, l’éthique et l’environnement.", sources: [{ label: "Swiss Olympic · Standard de la branche", href: "https://www.swissolympic.ch/fr/federations/instruments-conduite/Branchenstandard" }] },
    { date: "Saison 2026–2027", title: "Protocole médical de l’UEFA", text: "L’UEFA a annoncé un protocole de transmission médicale et des recommandations pour la prise en charge des spectateurs. Les exigences médicales minimales des compétitions restent les mêmes pour cette saison.", sources: [{ label: "UEFA · mise à jour de juillet 2026", href: uefaUpdate }] },
    { date: "1er janvier 2027", title: "Cours reconnus BLS-AED", text: "La période de transition pour dispenser des cours reconnus selon les directives 2021 s’achève le 31 décembre 2026. Demandez à votre prestataire de confirmer l’usage des directives SRC 2025.", sources: [{ label: "Swiss Resuscitation Council · directives 2025", href: "https://www.resuscitation.ch/fr/guidelines-2025" }] },
  ],
  de: [
    { date: "2026 → 2027", title: "Branchenstandard von Swiss Olympic", text: "Swiss Olympic veröffentlicht unterschiedliche Checklisten für Vereine mit oder ohne Bundesbeiträge. Die bisherigen Checklisten gelten bis 31. Dezember 2026. Der Standard betrifft Organisationsführung, Ethik und Umwelt.", sources: [{ label: "Swiss Olympic · Branchenstandard", href: "https://www.swissolympic.ch/verbaende/fuehrungsinstrumente/Branchenstandard" }] },
    { date: "Saison 2026–2027", title: "Medizinisches Übergabeprotokoll der UEFA", text: "Die UEFA hat ein medizinisches Übergabeprotokoll und Empfehlungen zur Versorgung von Zuschauenden angekündigt. Die medizinischen Mindestanforderungen der Wettbewerbe bleiben für diese Saison unverändert.", sources: [{ label: "UEFA · Mitteilung vom Juli 2026", href: uefaUpdate }] },
    { date: "1. Januar 2027", title: "Anerkannte BLS-AED-Kurse", text: "Die Übergangsfrist für anerkannte Kurse nach den Richtlinien von 2021 endet am 31. Dezember 2026. Lassen Sie sich vom Kursanbieter bestätigen, dass er nach den SRC-Richtlinien 2025 unterrichtet.", sources: [{ label: "Swiss Resuscitation Council · Guidelines 2025", href: "https://www.resuscitation.ch/guidelines-2025" }] },
  ],
} satisfies Record<Locale, Milestone[]>

const geneva = "https://www.ge.ch/dossier/geneve-soutient-sport-athletes/sport-associatif-releve-elite/soutien-aux-associations-fonds-du-sport"
const valais = "https://lex.vs.ch/api/annex_document_dictionaries/2934#page=1"
const zurich = "https://www.zks-zuerich.ch/system/files/2025-02/zks_sportmat_lebensrettungsgesellschaft.pdf#page=1"
const funding = {
  fr: [
    { label: "Zurich · sport de sauvetage", badge: { label: "Prévu pour 2027", tone: "green" }, detail: "La liste du ZKS applicable dès la période 2027 mentionne explicitement le DAE pour la Société suisse de sauvetage.", action: "Vérifiez la liste propre à votre fédération et les conditions de dépôt auprès du ZKS.", source: { label: "ZKS · liste du matériel de sauvetage", href: zurich } },
    { label: "Genève · Fonds du sport", badge: { label: "Sur dossier", tone: "blue" }, detail: "Le canton propose des aides pour le sport associatif. L’admissibilité d’un DAE dépend du dispositif et du projet.", action: "Demandez au Fonds si le poste défibrillateur est admissible avant de commander.", source: { label: "Canton de Genève · soutien aux associations", href: geneva } },
    { label: "Valais · matériel sportif", badge: { label: "Exclu de ce volet", tone: "amber" }, detail: "L’art. A4-1, al. 2, let. g et k exclut les appareils médicaux et le matériel de sauvetage de l’aide à l’achat de matériel sportif.", action: "Présentez le projet à la commune ou à l’exploitant du site. Confirmez par écrit toute participation.", source: { label: "Règlement valaisan · annexe 4", href: valais } },
    { label: "Commune ou propriétaire", badge: { label: "À convenir", tone: "blue" }, detail: "Pour un site partagé, la commune ou le propriétaire peut contribuer à l’équipement ou ouvrir l’accès à un DAE déjà installé.", action: "Précisez quels clubs peuvent y accéder, à quels horaires et qui assure les contrôles." },
    { label: "Sponsor, don ou budget du club", badge: { label: "Financement privé", tone: "green" }, detail: "Une contribution privée peut couvrir l’appareil, son armoire ou les frais récurrents sur décision du financeur.", action: "Préparez un devis détaillé pour le comité, avec les coûts initiaux et le budget de suivi." },
  ],
  de: [
    { label: "Zürich · Rettungssport", badge: { label: "Ab Periode 2027", tone: "green" }, detail: "Die ZKS-Materialliste für die Schweizerische Lebensrettungs-Gesellschaft führt ab Periode 2027 den AED ausdrücklich auf.", action: "Prüfen Sie die Liste Ihres Verbands und die Gesuchsbedingungen des ZKS.", source: { label: "ZKS · Sportmaterialliste Lebensrettungsgesellschaft", href: zurich } },
    { label: "Genf · Sportfonds", badge: { label: "Auf Gesuch", tone: "blue" }, detail: "Der Kanton fördert den Vereinssport. Ob ein AED beitragsberechtigt ist, hängt vom Fördergefäss und vom Projekt ab.", action: "Klären Sie vor der Bestellung mit dem Sportfonds, ob der AED als Kostenposition anerkannt wird.", source: { label: "Kanton Genf · Vereinsförderung", href: geneva } },
    { label: "Wallis · Sportmaterial", badge: { label: "Hier ausgeschlossen", tone: "amber" }, detail: "Art. A4-1 Abs. 2 Bst. g und k schliesst medizinische Geräte und Rettungsmaterial von Beiträgen an den Kauf von Sportmaterial aus.", action: "Wenden Sie sich mit dem Projekt an die Gemeinde oder den Anlagenbetreiber. Lassen Sie sich eine Beteiligung schriftlich bestätigen.", source: { label: "Walliser Reglement · Anhang 4", href: valais } },
    { label: "Gemeinde oder Eigentümerschaft", badge: { label: "Zu vereinbaren", tone: "blue" }, detail: "Bei gemeinsam genutzten Anlagen kann sich die Gemeinde oder Eigentümerschaft beteiligen oder einen bestehenden AED zugänglich machen.", action: "Klären Sie, welche Vereine wann Zugang haben und wer die Kontrollen übernimmt." },
    { label: "Sponsoring, Spenden oder Vereinsbudget", badge: { label: "Private Mittel", tone: "green" }, detail: "Ein privater Beitrag kann je nach Entscheid der Geldgebenden das Gerät, den Schrank oder laufende Kosten decken.", action: "Erstellen Sie für den Vorstand eine detaillierte Offerte mit einmaligen und laufenden Kosten." },
  ],
} satisfies Record<Locale, Row[]>

const sites: Record<Locale, Row[]> = {
  fr: [
    { label: "Salle ou gymnase", detail: "Équipement fixe près d’un passage fréquenté, avec signalétique visible.", action: "Vérifiez l’accès pendant les entraînements du soir et le week-end." },
    { label: "Stade ou terrain extérieur", detail: "Armoire extérieure adaptée à la pluie et aux températures de stockage du modèle. Chauffage si les conditions l’exigent.", action: "Testez le trajet depuis le terrain quand les locaux sont fermés." },
    { label: "Piscine ou vestiaires humides", detail: "Point d’accès visible et armoire adaptée, à l’écart des projections d’eau.", action: "Vérifiez avec l’exploitant la zone de pose et les limites de stockage du fabricant." },
    { label: "Tournoi ou club itinérant", detail: "DAE transportable avec sacoche et consignes de remise à l’équipe d’organisation.", action: "Désignez qui reçoit, vérifie et rend l’appareil, puis communiquez sa position à chaque site." },
    { label: "Plusieurs salles ou terrains", detail: "Emplacements déterminés après inspection des accès et des trajets réels.", action: "Prévoyez des contrôles documentés et attribuez un référent par emplacement." },
  ],
  de: [
    { label: "Sporthalle", detail: "Fester Standort an einem häufig genutzten Durchgang mit gut sichtbarer Kennzeichnung.", action: "Prüfen Sie den Zugang beim Abendtraining und am Wochenende." },
    { label: "Stadion oder Aussenplatz", detail: "Aussenschrank passend zu Regen und Lagertemperaturen des Geräts. Bei Bedarf mit Heizung.", action: "Testen Sie den Weg vom Spielfeld bei geschlossenen Gebäuden." },
    { label: "Schwimmbad oder feuchte Garderoben", detail: "Gut sichtbarer Zugang mit geeignetem Schrank ausserhalb des Spritzwasserbereichs.", action: "Klären Sie mit dem Betreiber die Montagezone und beachten Sie die Lagervorgaben des Herstellers." },
    { label: "Turnier oder Verein ohne festen Standort", detail: "Tragbarer AED mit Tasche und Übergabeanweisungen für das Organisationspersonal.", action: "Benennen Sie eine Person für Übernahme, Kontrolle und Rückgabe. Melden Sie den Standort an jedem Einsatzort." },
    { label: "Mehrere Hallen oder Spielfelder", detail: "Standorte nach Prüfung der Zugänge und der tatsächlichen Wege auswählen.", action: "Halten Sie Kontrollen fest und bestimmen Sie pro Standort eine verantwortliche Person." },
  ],
}

const examples = [
  { id: "heartsine-360p", label: "HeartSine 360P", fr: "Format compact pour un tournoi ou un club qui change de salle. Cartouche combinant batterie et électrodes.", de: "Kompakt für Turniere oder Vereine mit wechselnden Hallen. Kombikassette mit Batterie und Elektroden." },
  { id: "heartsine-500p", label: "HeartSine 500P", fr: "Pour un gymnase avec une équipe formée. Le CPR Advisor guide les compressions.", de: "Für Sporthallen mit geschultem Team. Der CPR Advisor unterstützt bei den Herzdruckmassagen." },
  { id: "reanibex-100", label: "Bexen Reanibex 100", fr: "Version connectée pour plusieurs sites. Vérifiez la couverture et le service de suivi prévu dans l’offre.", de: "Vernetzte Version für mehrere Standorte. Prüfen Sie die Netzabdeckung und den Überwachungsdienst in der Offerte." },
]

function featuredProducts(lang: Locale) {
  return examples.map(({ id, label, ...description }) => {
    const product = pricingContent[lang].products.find((item) => item.id === id)
    if (!product) throw new Error("Unknown Swiss device reference: " + id)
    return { label, text: description[lang], href: devicePath(id, lang), image: product.image }
  })
}

export interface AssociationContent extends QuoteFormContent {
  metaTitle: string
  metaDescription: string
  ogTitle: string
  ogDescription: string
  breadcrumbHome: string
  breadcrumbCurrent: string
  heroTitle: string
  heroSub: string
  formTitle: string
  formCompany: string
  formNeed: string
  formPlaceholder: string
  formChoices: string[]
  reviewed: string
  legalAnswer: string
  rules: Guide
  updatesTitle: string
  updates: Milestone[]
  funding: Guide
  fundingIntro: string
  sites: Guide
  productsTitle: string
  products: ReturnType<typeof featuredProducts>
  productLink: string
  offersTitle: string
  offers: Offer[]
  checklistTitle: string
  checklist: { title: string; text: string }[]
  faqTitle: string
  faq: { q: string; a: string }[]
  finalTitle: string
  finalText: string
  shortcuts: [string, string, string]
}

const titles = {
  fr: "Défibrillateur pour clubs sportifs | Obligation et aides",
  de: "Defibrillator für Sportvereine | Pflicht und Förderung",
}
const descriptions = {
  fr: "Défibrillateur pour clubs sportifs et associations. Vérifiez vos obligations, comparez les aides et choisissez entre l’achat et la location.",
  de: "Defibrillator für Sportvereine und andere Vereine. Prüfen Sie die AED-Pflicht, klären Sie Fördermöglichkeiten und vergleichen Sie Kauf und Miete.",
}
const legalAnswer = {
  fr: "Les textes fédéraux consultés au 2 décembre 2026 ne prévoient pas d’obligation générale d’achat pour tous les clubs. Des exigences de premiers secours peuvent s’appliquer selon le statut du club, le règlement de la compétition ou les conditions d’utilisation du site.",
  de: "Die bis zum 2. Dezember 2026 geprüften Bundesvorschriften sehen keine allgemeine Anschaffungspflicht für alle Vereine vor. Je nach Vereinsstatus, Wettbewerbsreglement oder Nutzungsbedingungen der Anlage können Erste-Hilfe-Vorgaben gelten.",
}

const fr: AssociationContent = {
  lang: "fr", canonical: swissHost + associationPagePath.fr,
  metaTitle: titles.fr, metaDescription: descriptions.fr, ogTitle: titles.fr, ogDescription: descriptions.fr,
  breadcrumbHome: "Accueil", breadcrumbCurrent: "Clubs et associations",
  heroTitle: "Défibrillateur pour clubs sportifs et associations",
  heroSub: "Équipez votre salle, votre stade ou vos tournois. Vérifiez les obligations de votre club, explorez les aides possibles et comparez achat et location.",
  formTitle: "Demander un devis pour votre club",
  formSubtitle: "Un conseiller vous oriente selon votre site, vos activités et votre budget.",
  formName: "Nom", formCompany: "Club ou association", formPhone: "Téléphone", formEmail: "E-mail",
  formNeed: "Votre projet", formPlaceholder: "Sélectionner un projet (facultatif)",
  formChoices: ["Équiper un site fixe", "Équiper un tournoi", "Équiper plusieurs sites", "Préparer une demande de financement"],
  formSubmit: "Demander un devis gratuit", formLegal: "Vos coordonnées servent à répondre à votre demande.",
  formSubject: "Devis CardioPro Suisse — Club ou association (FR)",
  reviewed: "Sources vérifiées le 2 décembre 2026",
  legalAnswer: legalAnswer.fr,
  rules: { title: "Le défibrillateur est-il obligatoire dans un club ?", columns: ["Situation", "Exigence ou recommandation", "À vérifier par le club"], rows: rules.fr },
  updatesTitle: "Ce qui évolue en 2026–2027", updates: updates.fr,
  funding: { title: "Quelles aides pour financer le défibrillateur ?", columns: ["Piste de financement", "Ce que la piste couvre", "Démarche à suivre"], rows: funding.fr },
  fundingIntro: "Commencez par vérifier si le site dispose déjà d’un DAE accessible à vos horaires. Si vous devez équiper le site, demandez au financeur de confirmer les dépenses admissibles avant de signer.",
  sites: { title: "Quel équipement selon votre installation sportive ?", columns: ["Site ou activité", "Configuration à étudier", "Point à vérifier"], rows: sites.fr },
  productsTitle: "Trois modèles à comparer", products: featuredProducts("fr"), productLink: "Voir la fiche produit",
  offersTitle: "Achat ou location pour votre club",
  offers: [
    { title: "Acheter un défibrillateur", price: "Dès " + buyPrice + " HT", terms: "Prix de l’appareil selon le modèle.", text: "Pour équiper un site sur la durée. Budgétez le boîtier, la signalétique, les consommables et le suivi selon le devis.", href: pricePagePath.fr, linkLabel: "Comparer les prix des défibrillateurs" },
    { title: "Louer un défibrillateur", price: "Dès " + rentalMonthlyChf[60] + " CHF HT/mois", terms: "Sur 60 mois, hors maintenance.", text: "Pour étaler le budget ou couvrir un tournoi. La formule d’un mois est à " + rentalMonthlyChf[1] + " CHF HT et celle de trois mois à " + rentalMonthlyChf[3] + " CHF HT/mois, hors maintenance.", href: rentalPath.fr, linkLabel: "Voir les durées de location" },
  ],
  checklistTitle: "Quatre étapes pour équiper votre club",
  checklist: [
    { title: "Vérifier les accès", text: "Repérez le DAE existant et testez son accès aux horaires du club, du public et des compétitions." },
    { title: "Établir un devis", text: "Chiffrez l’appareil, le boîtier, les consommables et les prestations. Faites confirmer les dépenses admissibles avant l’achat." },
    { title: "Installer et signaler", text: "Validez la pose avec le propriétaire, puis communiquez l’emplacement aux encadrants et aux clubs utilisateurs." },
    { title: "Organiser le suivi", text: "Désignez un responsable des contrôles. Suivez les dates de péremption et organisez des rappels avec un prestataire de formation." },
  ],
  faqTitle: "Questions des clubs et associations",
  faq: [
    { q: "Le défibrillateur devient-il obligatoire en 2027 pour tous les clubs sportifs ?", a: legalAnswer.fr },
    { q: "Un club peut-il obtenir une subvention pour acheter un DAE ?", a: "Vérifiez les conditions de votre canton et demandez une réponse écrite sur l’admissibilité du défibrillateur. Vous pouvez aussi présenter un devis chiffré à la commune, au propriétaire ou à un sponsor." },
    { q: "Peut-on partager le défibrillateur de la commune ?", a: "Oui, si l’exploitant valide l’usage et l’accès pendant vos activités. Testez le trajet, renseignez les encadrants et désignez qui contrôle l’appareil et ses consommables." },
    { q: "Peut-on louer un défibrillateur pour un seul tournoi ?", a: "La location d’un mois est à " + rentalMonthlyChf[1] + " CHF HT, hors maintenance. Précisez le nombre de sites, les dates, les modalités de transport et les exigences de votre organisateur." },
    { q: "Quel DAE choisir si le club accueille des enfants ?", a: "Vérifiez la configuration pédiatrique compatible, les limites d’âge ou de poids et les consignes du fabricant. Prévoyez les consommables correspondants et informez les encadrants." },
  ],
  finalTitle: "Un conseiller vous oriente",
  finalText: "Décrivez vos installations et votre calendrier. Nous vous aidons à établir un devis à présenter au comité ou à un financeur.",
  shortcuts: ["Obligations et règles", "Aides au financement", "Achat et location"],
}

const de: AssociationContent = {
  lang: "de", canonical: swissHost + associationPagePath.de,
  metaTitle: titles.de, metaDescription: descriptions.de, ogTitle: titles.de, ogDescription: descriptions.de,
  breadcrumbHome: "Startseite", breadcrumbCurrent: "Vereine und Sportclubs",
  heroTitle: "Defibrillator für Sportvereine und andere Vereine",
  heroSub: "Rüsten Sie Ihre Halle, Ihr Stadion oder Ihre Turniere aus. Klären Sie die Pflichten Ihres Vereins, prüfen Sie Fördermöglichkeiten und vergleichen Sie Kauf und Miete.",
  formTitle: "Offerte für Ihren Verein anfragen",
  formSubtitle: "Wir beraten Sie passend zu Ihrer Anlage, Ihren Aktivitäten und Ihrem Budget.",
  formName: "Name", formCompany: "Name des Vereins", formPhone: "Telefon", formEmail: "E-Mail",
  formNeed: "Ihr Vorhaben", formPlaceholder: "Vorhaben auswählen (optional)",
  formChoices: ["Fest installierten Standort ausrüsten", "Turnier ausrüsten", "Mehrere Standorte ausrüsten", "Ein Fördergesuch vorbereiten"],
  formSubmit: "Kostenlose Offerte anfragen", formLegal: "Wir verwenden Ihre Kontaktdaten zur Beantwortung Ihrer Anfrage.",
  formSubject: "Offerte CardioPro Schweiz — Verein (DE)",
  reviewed: "Quellen geprüft am 2. Dezember 2026",
  legalAnswer: legalAnswer.de,
  rules: { title: "Ist ein Defibrillator für Ihren Verein Pflicht?", columns: ["Situation", "Vorgabe oder Empfehlung", "Was der Verein prüfen sollte"], rows: rules.de },
  updatesTitle: "Was sich 2026–2027 ändert", updates: updates.de,
  funding: { title: "Wie lässt sich ein Defibrillator finanzieren?", columns: ["Finanzierungsmöglichkeit", "Was gefördert werden kann", "Vorgehen"], rows: funding.de },
  fundingIntro: "Prüfen Sie zuerst, ob an Ihrer Anlage bereits ein AED zu Ihren Nutzungszeiten zugänglich ist. Ist ein eigener AED nötig, lassen Sie sich vor Vertragsabschluss die anrechenbaren Kosten bestätigen.",
  sites: { title: "Welche Ausstattung passt zu Ihrer Sportanlage?", columns: ["Anlage oder Aktivität", "Mögliche Ausstattung", "Was zu prüfen ist"], rows: sites.de },
  productsTitle: "Drei Modelle im Vergleich", products: featuredProducts("de"), productLink: "Produktdetails ansehen",
  offersTitle: "Defibrillator für Ihren Verein kaufen oder mieten",
  offers: [
    { title: "Defibrillator kaufen", price: "Ab " + buyPrice + " exkl. MwSt.", terms: "Gerätepreis je nach Modell.", text: "Für die langfristige Ausstattung eines Standorts. Budgetieren Sie Schrank, Kennzeichnung, Verbrauchsmaterial und Betreuung gemäss Offerte.", href: pricePagePath.de, linkLabel: "Defibrillator-Preise vergleichen" },
    { title: "Defibrillator mieten", price: "Ab CHF " + rentalMonthlyChf[60] + " pro Monat exkl. MwSt.", terms: "Bei 60 Monaten Laufzeit, ohne Wartung.", text: "Zur Verteilung der Kosten oder für ein Turnier. Ein Monat kostet CHF " + rentalMonthlyChf[1] + " exkl. MwSt., drei Monate kosten CHF " + rentalMonthlyChf[3] + " pro Monat exkl. MwSt., jeweils ohne Wartung.", href: rentalPath.de, linkLabel: "Mietlaufzeiten ansehen" },
  ],
  checklistTitle: "In vier Schritten zum AED für Ihren Verein",
  checklist: [
    { title: "Zugang prüfen", text: "Suchen Sie den vorhandenen AED und testen Sie den Zugang während Trainings, Publikumsbetrieb und Wettbewerben." },
    { title: "Offerte einholen", text: "Erfassen Sie Gerät, Schrank, Verbrauchsmaterial und Leistungen. Lassen Sie sich die anrechenbaren Kosten vor dem Kauf bestätigen." },
    { title: "Installieren und kennzeichnen", text: "Stimmen Sie die Montage mit der Eigentümerschaft ab. Informieren Sie Betreuende und alle nutzenden Vereine über den Standort." },
    { title: "Kontrollen organisieren", text: "Bestimmen Sie eine Person für die Kontrollen. Überwachen Sie Ablaufdaten und planen Sie Auffrischungen mit einem Schulungsanbieter." },
  ],
  faqTitle: "Häufige Fragen von Vereinen",
  faq: [
    { q: "Wird ein Defibrillator 2027 für alle Sportvereine Pflicht?", a: legalAnswer.de },
    { q: "Kann ein Verein Fördermittel für den Kauf eines AED erhalten?", a: "Prüfen Sie die Bedingungen Ihres Kantons und lassen Sie die Beitragsfähigkeit des Geräts schriftlich bestätigen. Sie können auch der Gemeinde, der Eigentümerschaft oder einem Sponsor eine detaillierte Offerte vorlegen." },
    { q: "Können wir den Defibrillator der Gemeinde mitbenutzen?", a: "Ja, wenn der Betreiber der Nutzung zustimmt und der AED während Ihrer Aktivitäten zugänglich ist. Testen Sie die Wege, informieren Sie die Betreuenden und klären Sie, wer Gerät und Verbrauchsmaterial kontrolliert." },
    { q: "Lässt sich ein Defibrillator für ein einzelnes Turnier mieten?", a: "Die Miete für einen Monat beträgt CHF " + rentalMonthlyChf[1] + " exkl. MwSt., ohne Wartung. Geben Sie Anzahl der Standorte, Termine, Transport und Vorgaben des Veranstalters an." },
    { q: "Welcher AED passt zu einem Verein mit Kindern?", a: "Prüfen Sie die kompatible Kinderkonfiguration, Alters- oder Gewichtsgrenzen und Herstellervorgaben. Planen Sie das passende Verbrauchsmaterial ein und informieren Sie die Betreuenden." },
  ],
  finalTitle: "Wir beraten Sie gerne",
  finalText: "Beschreiben Sie Ihre Anlagen und Ihren Zeitplan. Wir helfen Ihnen bei einer Offerte für den Vorstand oder die Geldgebenden.",
  shortcuts: ["Pflichten und Vorgaben", "Fördermöglichkeiten", "Kauf und Miete"],
}

export const associationContent: Record<Locale, AssociationContent> = { fr, de }

export function buildAssociationJsonLd(c: AssociationContent) {
  const isFr = c.lang === "fr"
  const breadcrumbId = c.canonical + "#breadcrumb"
  const serviceId = c.canonical + "#service"
  const references = [...c.rules.rows, ...c.funding.rows].flatMap(({ source }) => source ? [source.href] : [])
  references.push(...c.updates.flatMap(({ sources }) => sources.map(({ href }) => href)))

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(c.lang),
      buildWebsiteSchema(),
      {
        "@type": "WebPage", "@id": c.canonical + "#webpage", url: c.canonical,
        name: c.metaTitle, description: c.metaDescription, inLanguage: isFr ? "fr-CH" : "de-CH",
        datePublished: CONTENT_DATE_PUBLISHED, dateModified: associationUpdated,
        isPartOf: { "@id": WEBSITE_ID }, breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": serviceId }, citation: references,
      },
      {
        "@type": "BreadcrumbList", "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: swissHost + "/" + c.lang + "/" },
          { "@type": "ListItem", position: 2, name: c.breadcrumbCurrent, item: c.canonical },
        ],
      },
      {
        "@type": "Service", "@id": serviceId, name: c.heroTitle, description: c.metaDescription,
        provider: { "@id": ORGANIZATION_ID }, areaServed: { "@type": "Country", name: "Switzerland" },
        audience: { "@type": "Audience", audienceType: c.breadcrumbCurrent },
        hasOfferCatalog: {
          "@type": "OfferCatalog", name: c.offersTitle,
          itemListElement: c.offers.map((offer, index) => ({
            "@type": "Offer", name: offer.title, url: swissHost + offer.href,
            description: offer.price + ". " + offer.terms,
            priceSpecification: index === 0
              ? { "@type": "PriceSpecification", minPrice, priceCurrency, valueAddedTaxIncluded: false }
              : {
                  "@type": "UnitPriceSpecification", price: rentalMonthlyChf[60], priceCurrency, valueAddedTaxIncluded: false,
                  unitCode: "MON", billingDuration: { "@type": "QuantitativeValue", value: 60, unitCode: "MON" },
                },
          })),
        },
      },
      buildFaqSchema(c.canonical, c.lang, c.faq),
    ],
  }
}
