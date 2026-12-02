import PricingCataloguePage from "@/components/sections/PricingCataloguePage"
import { shockCatalogueContent, shockCatalogueDate, shockCatalogueMetadata } from "@/lib/shock-catalogue"

const c = shockCatalogueContent("fr", "DAE")
export const metadata = shockCatalogueMetadata(c, "DAE")

export default function Page() {
  return <PricingCataloguePage c={c} date={shockCatalogueDate} />
}
