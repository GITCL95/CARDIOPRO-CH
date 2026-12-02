import AccessoryCataloguePage from "@/components/sections/AccessoryCataloguePage"
import { accessoryMetadata } from "@/lib/accessory-catalogue"

export const metadata = accessoryMetadata("batterie", "de")

export default function Page() {
  return <AccessoryCataloguePage lang="de" category="batterie" />
}
