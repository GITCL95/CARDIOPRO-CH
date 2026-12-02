import ShockCataloguePage from "@/components/sections/ShockCataloguePage"
import { shockCatalogueContent, shockCatalogueMetadata } from "@/lib/shock-catalogue"

const c = shockCatalogueContent("fr", "DSA")
export const metadata = shockCatalogueMetadata(c, "DSA")

export default function Page() {
  return <ShockCataloguePage c={c} />
}
