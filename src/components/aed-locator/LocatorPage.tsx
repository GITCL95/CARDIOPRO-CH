import Link from "next/link";
import { Phone } from "lucide-react";
import AedLocator from "./AedLocator";
import { locatorCopy } from "./locator-copy";
import type { Country, Language } from "./locator-data";

const homeLabel = { fr: "Accueil", nl: "Home", de: "Startseite" };
const breadcrumb = { fr: "Fil d’Ariane", nl: "Broodkruimelpad", de: "Breadcrumb-Navigation" };
const mapLabel = { fr: "Carte des DAE", nl: "AED-kaart", de: "AED-Karte" };

export default function LocatorPage({ country, language, home }: { country: Country; language: Language; home: string }) {
  const copy = locatorCopy(country, language);
  const number = country === "be" ? "112" : "144";
  return (
    <div className="aed-page">
      <section className="aed-hero">
        <div className="aed-shell">
          <nav aria-label={breadcrumb[language]}>
            <Link href={home}>{homeLabel[language]}</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{mapLabel[language]}</span>
          </nav>
          <h1>{copy.h1}</h1>
          <p className="aed-intro">{copy.intro}</p>
          <p className="aed-emergency"><Phone size={15} aria-hidden />{copy.emergency} <a href={`tel:${number}`}>{number}</a></p>
        </div>
      </section>
      <div className="aed-shell">
        <AedLocator country={country} language={language} />
      </div>
    </div>
  );
}
