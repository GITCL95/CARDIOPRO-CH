import AccessoryCataloguePage from "@/components/sections/AccessoryCataloguePage"
import { accessoryMetadata } from "@/lib/accessory-catalogue"

export const metadata = accessoryMetadata("electrodes", "fr")

export default function Page() {
  return <AccessoryCataloguePage lang="fr" category="electrodes" />
}
