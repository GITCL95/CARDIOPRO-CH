import type { Country, Language } from "./locator-data";

const fr = {
  mapLink: "Voir la carte",
  equip: "Un défibrillateur pour vos locaux",
  quote: "Demander un devis",
  deviceAlt: "Défibrillateur Mediana A16",
  aed: "DAE",
  contribute: "Déclarez votre défibrillateur",
  register: "Enregistrer un DAE",
  beReport: "Retrouvez le formulaire et la procédure de déclaration auprès du SPF Santé publique.",
  chReport: "Transmettez un emplacement ou corrigez les informations d’un appareil auprès de Defikarte.",
  add: "Contribuer à Defikarte",
  faqTitle: "Questions fréquentes",
  scope: "Appareils dans la zone affichée",
  scopeEmpty: "Aucun appareil répertorié dans cette zone. Déplacez la carte ou lancez une recherche.",
  faq: [
    ["Comment trouver un défibrillateur près de chez moi ?", "Saisissez une ville ou un code postal, ou sélectionnez « Autour de moi » pour lancer la recherche depuis votre position. Vous pouvez aussi zoomer sur la carte pour afficher les appareils d’un quartier."],
    ["Comment savoir si un défibrillateur est accessible ?", "Chaque fiche indique l’accès et les horaires lorsqu’ils sont renseignés. Cochez le filtre 24 h/24 pour afficher les points dont la source indique des horaires continus."],
    ["À quoi correspond la distance affichée ?", "Les résultats sont triés par distance à vol d’oiseau. Pour une recherche par ville ou code postal, le calcul part du centre de la localité. Vous pouvez ajuster le rayon de 2 à 50 km."],
    ["D’où viennent les emplacements des défibrillateurs ?", "Les emplacements proviennent de la base cartographique liée sous la carte. Les horaires et conditions d’accès affichés correspondent aux informations de cette source au moment de l’import."],
  ],
};

const nl: typeof fr = {
  mapLink: "Bekijk de kaart",
  equip: "Een AED voor je locatie",
  quote: "Vraag een offerte aan",
  deviceAlt: "Mediana A16-defibrillator",
  aed: "AED",
  contribute: "Registreer je AED",
  register: "Een AED registreren",
  beReport: "Bekijk het formulier en de registratieprocedure van de FOD Volksgezondheid.",
  chReport: "Geef een locatie door of verbeter de gegevens van een toestel bij Defikarte.",
  add: "Bijdragen aan Defikarte",
  faqTitle: "Veelgestelde vragen",
  scope: "AED’s in het getoonde gebied",
  scopeEmpty: "Geen AED’s in dit gebied. Verschuif de kaart of zoek een plaats.",
  faq: [
    ["Hoe vind ik een AED in mijn buurt?", "Zoek op gemeente of postcode, of kies ‘In mijn buurt’ om vanaf je locatie te zoeken. Je kunt ook op de kaart inzoomen om de AED’s in een wijk te zien."],
    ["Hoe weet ik of een AED toegankelijk is?", "Bij elk toestel staan de toegang en openingsuren als die beschikbaar zijn. Gebruik de 24/7-filter voor toestellen waarvoor de bron doorlopende toegangstijden vermeldt."],
    ["Wat betekent de afstand bij een AED?", "De resultaten staan op volgorde van afstand in vogelvlucht. Bij een gemeente of postcode begint de meting in het centrum van de plaats. De straal is instelbaar van 2 tot 50 km."],
    ["Waar komen de AED-locaties vandaan?", "De bron staat onder de kaart. De vermelde toegang en openingsuren komen uit de gegevens op het moment van import."],
  ],
};

const de: typeof fr = {
  mapLink: "Karte ansehen",
  equip: "Ein Defibrillator für Ihren Standort",
  quote: "Offerte anfordern",
  deviceAlt: "Mediana A16 Defibrillator",
  aed: "AED",
  contribute: "Melden Sie Ihren Defibrillator",
  register: "AED erfassen",
  beReport: "Das Formular und weitere Informationen finden Sie beim FÖD Volksgesundheit.",
  chReport: "Melden Sie einen Standort oder korrigieren Sie die Angaben zu einem vorhandenen Gerät bei Defikarte.",
  add: "Bei Defikarte mitmachen",
  faqTitle: "Häufig gestellte Fragen",
  scope: "AEDs im sichtbaren Kartenausschnitt",
  scopeEmpty: "In diesem Ausschnitt sind keine AEDs erfasst. Verschieben Sie die Karte oder suchen Sie einen Ort.",
  faq: [
    ["Wie finde ich einen Defibrillator in meiner Nähe?", "Suchen Sie nach Ort oder Postleitzahl oder wählen Sie «In meiner Nähe». Sie können auch in die Karte hineinzoomen, um Geräte in einem Quartier anzuzeigen."],
    ["Woran erkenne ich, ob ein Defibrillator zugänglich ist?", "Die Detailansicht zeigt die gemeldeten Zugangsbedingungen und Öffnungszeiten. Mit dem 24-Stunden-Filter sehen Sie Geräte, für die durchgehende Öffnungszeiten eingetragen sind."],
    ["Was bedeutet die angezeigte Entfernung?", "Die Ergebnisse sind nach Luftlinie sortiert. Bei der Ortssuche wird die Entfernung ab der Ortsmitte berechnet. Sie können den Umkreis von 2 bis 50 km einstellen."],
    ["Woher stammen die AED-Standorte?", "Die Datenquelle ist unter der Karte verlinkt. Die Angaben zu Zugang und Öffnungszeiten entsprechen dem Stand zum Importzeitpunkt."],
  ],
};

export const pageCopy = { fr, nl, de };

export function reportingLink(country: Country, language: Language) {
  const copy = pageCopy[language];
  if (country === "ch") return { href: "https://www.defikarte.ch/project", text: copy.chReport, label: copy.add };
  return {
    href: language === "nl"
      ? "https://www.health.belgium.be/nl/tools/automatische-externe-defibrillator-aed-registreren"
      : "https://www.health.belgium.be/fr/outils/enregistrer-defibrillateur-externe-automatique-dea",
    text: copy.beReport,
    label: copy.register,
  };
}
