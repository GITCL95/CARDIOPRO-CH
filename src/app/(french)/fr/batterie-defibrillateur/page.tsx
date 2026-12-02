import AccessoryCataloguePage from "@/components/sections/AccessoryCataloguePage"
import { accessoryMetadata } from "@/lib/accessory-catalogue"

export const metadata = accessoryMetadata("batterie", "fr")

export default function Page() {
  return <AccessoryCataloguePage lang="fr" category="batterie" />
}
