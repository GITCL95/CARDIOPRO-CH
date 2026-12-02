import { notFound } from "next/navigation"
import { DeviceDetailPage } from "@/components/sections/DeviceDetailPage"
import { deviceMetadata, deviceParams, getDevice } from "@/lib/device-pages"

const locale = "de"
type Params = Promise<{ product: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return deviceParams(locale)
}

async function resolveDevice(params: Params) {
  const { product } = await params
  const device = getDevice(locale, product)
  if (!device) notFound()
  return device
}

export async function generateMetadata({ params }: { params: Params }) {
  return deviceMetadata(await resolveDevice(params), locale)
}

export default async function DevicePage({ params }: { params: Params }) {
  return <DeviceDetailPage locale={locale} product={await resolveDevice(params)} />
}
