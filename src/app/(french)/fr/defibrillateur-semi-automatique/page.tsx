import PricingCataloguePage from "@/components/sections/PricingCataloguePage"
import { shockCatalogueContent, shockCatalogueDate, shockCatalogueMetadata } from "@/lib/shock-catalogue"

const c = shockCatalogueContent("fr", "DSA")
export const metadata = shockCatalogueMetadata(c, "DSA")

export default function Page() {
  return <PricingCataloguePage c={c} date={shockCatalogueDate} />
}
