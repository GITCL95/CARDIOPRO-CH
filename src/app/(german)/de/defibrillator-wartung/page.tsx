import MaintenancePage from "@/components/sections/MaintenancePage"
import { maintenanceMetadata } from "@/lib/maintenance"

export const metadata = maintenanceMetadata("de")

export default function Page() {
  return <MaintenancePage lang="de" />
}
