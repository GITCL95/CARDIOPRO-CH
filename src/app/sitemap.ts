import type { MetadataRoute } from "next"
import { associationPagePath, associationUpdated } from "@/lib/association"
import { accessoryCatalogueDate } from "@/lib/accessory-catalogue"
import { accessoryCategories, accessoryPaths } from "@/lib/accessory-paths"
import { devicePath, maintenancePagePath, portablePagePath, pricePagePath, shockPagePath, swissHost } from "@/lib/device-paths"
import { enterprisePagePath, enterpriseUpdated } from "@/lib/enterprise"
import { maintenanceUpdated } from "@/lib/maintenance"
import { particulierPagePath, particulierUpdated } from "@/lib/particulier"
import { portableCatalogueDate } from "@/lib/portable-catalogue"
import { productsFr } from "@/lib/pricing-products"
import { shockCatalogueDate } from "@/lib/shock-catalogue"
import { locatorPaths, locatorUpdatedOn } from "@/lib/locator-paths"

const lastCatalogueUpdate = "2026-12-02"
const lastOriginalUpdate = "2026-07-12"
const homeUpdated = "2026-12-03"

const pairs = [
  ["/fr/", "/de/", homeUpdated],
  [pricePagePath.fr, pricePagePath.de, lastCatalogueUpdate],
  [shockPagePath.DAE.fr, shockPagePath.DAE.de, shockCatalogueDate],
  [shockPagePath.DSA.fr, shockPagePath.DSA.de, shockCatalogueDate],
  [portablePagePath.fr, portablePagePath.de, portableCatalogueDate],
  [locatorPaths.fr, locatorPaths.de, locatorUpdatedOn],
  ...accessoryCategories.map((category) => [accessoryPaths[category].fr, accessoryPaths[category].de, accessoryCatalogueDate] as const),
  ["/fr/location-defibrillateur/", "/de/defibrillator-mieten/", lastOriginalUpdate],
  [maintenancePagePath.fr, maintenancePagePath.de, maintenanceUpdated],
  [enterprisePagePath.fr, enterprisePagePath.de, enterpriseUpdated],
  [particulierPagePath.fr, particulierPagePath.de, particulierUpdated],
  [associationPagePath.fr, associationPagePath.de, associationUpdated],
  ["/fr/a-propos/", "/de/ueber-uns/", lastCatalogueUpdate],
  ["/fr/contact/", "/de/kontakt/", lastCatalogueUpdate],
] as const

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const devicePairs = productsFr.map(({ id }) => [devicePath(id, "fr"), devicePath(id, "de"), lastCatalogueUpdate] as const)
  return [...pairs, ...devicePairs].flatMap(([fr, de, lastModified]) => {
    const languages = { "fr-CH": swissHost + fr, "de-CH": swissHost + de, "x-default": swissHost + fr }
    return [languages["fr-CH"], languages["de-CH"]].map((url) => ({ url, lastModified, alternates: { languages } }))
  })
}
