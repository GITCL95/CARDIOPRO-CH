import ShockCataloguePage from "@/components/sections/ShockCataloguePage"
import { shockCatalogueContent, shockCatalogueMetadata } from "@/lib/shock-catalogue"

const c = shockCatalogueContent("fr", "DAE")
export const metadata = shockCatalogueMetadata(c, "DAE")

export default function Page() {
  return <ShockCataloguePage c={c} />
}
