import { metadata, SiteDocument } from "@/app/document"

export { metadata }

export default function GermanRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="de-CH">{children}</SiteDocument>
}
