import PricingCataloguePage from "@/components/sections/PricingCataloguePage"
import { portableCatalogueContent, portableCatalogueDate, portableCatalogueMetadata } from "@/lib/portable-catalogue"

const c = portableCatalogueContent("fr")
export const metadata = portableCatalogueMetadata(c)

export default function Page() {
  return <PricingCataloguePage c={c} date={portableCatalogueDate} />
}
