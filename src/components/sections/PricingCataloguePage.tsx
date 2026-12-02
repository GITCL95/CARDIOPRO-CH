import PricingPage from "@/components/sections/PricingPage"
import { buildPricingJsonLd, type PricingContent } from "@/lib/pricing"
import { translations } from "@/lib/translations"

export default function PricingCataloguePage({ c, date }: { c: PricingContent; date: string }) {
  const jsonLd = buildPricingJsonLd(c, { published: date, modified: date })
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PricingPage t={translations[c.lang]} c={c} />
    </>
  )
}
