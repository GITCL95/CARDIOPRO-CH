import { ArrowRight } from "lucide-react"
import type { QuoteFormContent } from "@/components/shared/QuoteModal"

interface CatalogueQuoteFormProps {
  c: QuoteFormContent & { formTitle: string; formModel: string; formModelAdvice: string }
  productType?: string
  options: { id: string; label: string }[]
}

export default function CatalogueQuoteForm({ c, productType, options }: CatalogueQuoteFormProps) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/[0.08] p-5 sm:p-7">
      <div className="mb-5">
        <p className="font-display text-xl font-bold text-white">{c.formTitle}</p>
        <p className="mt-1 text-xs text-white/75">{c.formSubtitle}</p>
      </div>
      <form
        action="https://formspree.io/f/meendqow"
        method="POST"
        className="flex flex-col gap-3"
      >
        <input type="hidden" name="_language" value={c.lang} />
        <input type="hidden" name="_subject" value={c.formSubject} />
        <input type="hidden" name="page" value={c.canonical} />
        {productType && <input type="hidden" name="type_produit" value={productType} />}
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="catalog-quote-name" className="mb-1 block text-xs font-medium text-white/75">
              {c.formName} *
            </label>
            <input
              required
              id="catalog-quote-name"
              type="text"
              name="nom"
              autoComplete="name"
              placeholder={c.lang === "fr" ? "Jean Dupont" : "Max Müller"}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/40 transition-all focus:border-white/50 focus:bg-white/15 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="catalog-quote-phone" className="mb-1 block text-xs font-medium text-white/75">
              {c.formPhone} *
            </label>
            <input
              required
              id="catalog-quote-phone"
              type="tel"
              name="telephone"
              autoComplete="tel"
              placeholder="+41 22 518 09 36"
              className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/40 transition-all focus:border-white/50 focus:bg-white/15 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="catalog-quote-email" className="mb-1 block text-xs font-medium text-white/75">
            {c.formEmail} *
          </label>
          <input
            required
            id="catalog-quote-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder={c.lang === "fr" ? "jean@entreprise.ch" : "max@firma.ch"}
            className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/40 transition-all focus:border-white/50 focus:bg-white/15 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="catalog-quote-model" className="mb-1 block text-xs font-medium text-white/75">{c.formModel}</label>
          <select
            name="modele"
            id="catalog-quote-model"
            className="w-full min-w-0 rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white transition-all focus:border-white/50 focus:outline-none"
          >
            <option value="" className="bg-white text-[#021647]">
              {c.lang === "fr" ? "Choisir un modèle" : "Modell wählen"}
            </option>
            {options.map(({ id, label }) => (
              <option key={id} value={id} className="bg-white text-[#021647]">{label}</option>
            ))}
            <option value="conseil" className="bg-white text-[#021647]">
              {c.formModelAdvice}
            </option>
          </select>
        </div>

        <button
          type="submit"
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-[#E63946] py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#E63946]/90"
        >
          {c.formSubmit}
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-center text-xs text-white/75">{c.formLegal}</p>
      </form>
    </div>
  )
}
