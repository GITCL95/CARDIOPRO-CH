"use client"

import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { useState } from "react"
import type { Locale } from "@/lib/translations"

const brands = [
  { name: "HeartSine", file: "heartsine-480.png", width: 151, height: 33 },
  { name: "ZOLL", file: "zoll-360.webp", width: 120, height: 60 },
  { name: "MEDIANA", file: "mediana.png", width: 152, height: 28 },
  { name: "Bexen Cardio", file: "bexen.png", width: 158, height: 27 },
  { name: "Physio-Control", file: "physio.png", width: 60, height: 60 },
] as const

export function HomeBrandStrip({ locale }: { locale: Locale }) {
  const [paused, setPaused] = useState(false)
  const french = locale === "fr"
  const heading = french ? "Les marques de notre catalogue" : "Marken aus unserem Sortiment"
  const control = french
    ? (paused ? "Reprendre le défilement des logos" : "Mettre le défilement des logos en pause")
    : (paused ? "Logos weiterlaufen lassen" : "Logos anhalten")
  const ControlIcon = paused ? Play : Pause

  return (
    <section className="overflow-hidden border-y border-[#dbe3ee] bg-[#f1f4f9] pb-5 pt-4 sm:pb-6 sm:pt-5" aria-labelledby="home-brands-title">
      <div className="relative mx-auto flex min-h-9 max-w-7xl items-center justify-center px-14">
        <h2 id="home-brands-title" className="text-center text-[11px] font-bold uppercase tracking-[0.16em] text-[#4a5973]">{heading}</h2>
        <button
          type="button"
          aria-label={control}
          onClick={() => setPaused((value) => !value)}
          className="absolute right-4 flex size-9 items-center justify-center rounded-full text-[#0E3A82] hover:bg-white sm:right-6 motion-reduce:hidden"
        >
          <ControlIcon size={14} aria-hidden="true" />
        </button>
      </div>
      <div className="group mt-3 overflow-hidden">
        <div
          data-paused={paused}
          className="flex w-max animate-[home-brand-scroll_40s_linear_infinite] group-hover:[animation-play-state:paused] data-[paused=true]:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none"
        >
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className={`flex w-[max(100vw,64rem)] shrink-0 items-center justify-around px-3 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 ${duplicate ? "motion-reduce:hidden" : ""}`}
            >
              {brands.map(({ name, file, width, height }) => (
                <li key={name} className="flex h-16 w-40 shrink-0 items-center justify-center motion-reduce:w-32">
                  <Image src={`/images/marques/${file}`} alt={duplicate ? "" : name} width={width} height={height} className="h-auto max-h-[60px] w-auto max-w-[min(100%,158px)] object-contain" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
