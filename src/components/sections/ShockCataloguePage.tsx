import PricingPage from "@/components/sections/PricingPage"
import { buildPricingJsonLd, type PricingContent } from "@/lib/pricing"
import { shockCatalogueDate } from "@/lib/shock-catalogue"
import { translations } from "@/lib/translations"

export default function ShockCataloguePage({ c }: { c: PricingContent }) {
  const jsonLd = buildPricingJsonLd(c, { published: shockCatalogueDate, modified: shockCatalogueDate })
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PricingPage t={translations[c.lang]} c={c} />
    </>
  )
}
