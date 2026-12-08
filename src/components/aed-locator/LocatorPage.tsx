import Link from "next/link";
import { ArrowDown, ChevronDown, Phone } from "lucide-react";
import type { ReactNode } from "react";
import AedLocator from "./AedLocator";
import { locatorCopy } from "./locator-copy";
import { countries, type Country, type Language } from "./locator-data";
import { pageCopy } from "./locator-page-copy";

const homeLabel = { fr: "Accueil", nl: "Home", de: "Startseite" };
const breadcrumb = { fr: "Fil d’Ariane", nl: "Broodkruimelpad", de: "Breadcrumb-Navigation" };
const mapLabel = { fr: "Carte des DAE", nl: "AED-kaart", de: "AED-Karte" };

type Props = { country: Country; language: Language; home: string; photo: string; quote: ReactNode; url: string };

export default function LocatorPage({ country, language, home, photo, quote, url }: Props) {
  const copy = locatorCopy(country, language);
  const ui = pageCopy[language];
  const source = countries[country];
  const number = country === "be" ? "112" : "144";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: copy.title,
        description: copy.description,
        inLanguage: `${language}-${country.toUpperCase()}`,
        breadcrumb: { "@id": url + "#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: homeLabel[language], item: new URL(home, url).href },
          { "@type": "ListItem", position: 2, name: mapLabel[language], item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: ui.faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return (
    <div className="aed-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="aed-hero">
        <div className="aed-shell aed-hero-grid">
          <div className="aed-hero-copy">
            <nav aria-label={breadcrumb[language]}>
              <Link href={home}>{homeLabel[language]}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{mapLabel[language]}</span>
            </nav>
            <h1>{copy.h1}</h1>
            <p className="aed-intro">{copy.intro}</p>
            <div className="aed-hero-actions">
              <a className="aed-jump" href="#carte-dae">{ui.mapLink}<ArrowDown size={16} aria-hidden /></a>
              <p className="aed-emergency"><Phone size={15} aria-hidden />{copy.emergency} <a href={`tel:${number}`}>{number}</a></p>
            </div>
            <p className="aed-hero-source">{mapLabel[language]} · <a href={source.sourceUrl}>{source.source}</a></p>
          </div>
          <aside className="aed-promo" aria-label={ui.equip}>
            <div className="aed-promo-content">
              <p className="aed-promo-brand" aria-label="CardioPro">Cardio<span>Pro</span></p>
              <h2>{ui.equip}</h2>
              <img src={photo} alt={ui.deviceAlt} width="700" height="700" fetchPriority="high" />
              {quote}
            </div>
          </aside>
        </div>
      </section>
      <div className="aed-shell">
        <AedLocator country={country} language={language} />
        <section className="aed-faq" aria-labelledby="aed-faq-title">
          <h2 id="aed-faq-title">{ui.faqTitle}</h2>
          {ui.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={18} aria-hidden /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}
