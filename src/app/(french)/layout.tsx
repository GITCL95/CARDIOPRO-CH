import { metadata, SiteDocument } from "@/app/document"

export { metadata }

export default function FrenchRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="fr-CH">{children}</SiteDocument>
}
