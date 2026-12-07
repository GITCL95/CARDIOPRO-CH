"use client"

import Link from "next/link"
import { locatorLabels, locatorPaths } from "@/lib/locator-paths"
import { motion } from "motion/react"
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  CreditCard,
  HeartPulse,
  House,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
  Wrench,
  Zap,
} from "lucide-react"
import type { Translations } from "@/lib/translations"
import { maintenancePagePath } from "@/lib/device-paths"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { NumberTicker } from "@/components/premium/number-ticker"

interface BelowFoldProps {
  t: Translations
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

export default function InstitutionalBelowFold({ t }: BelowFoldProps) {
  return (
    <>
      <StatsSection t={t} />
      <EnterpriseSection t={t} />
      <BlogSection t={t} />
      <FaqSection t={t} />
      <AdvantagesSection t={t} />
      <ContactStrip t={t} />
      <Footer t={t} />
    </>
  )
}

function SectionHeader({
  kicker,
  title,
  subtitle,
  invert = false,
}: {
  kicker: string
  title: string
  subtitle?: string
  invert?: boolean
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <span
        className={
          invert
            ? "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.11em] text-white"
            : "section-kicker"
        }
      >
        {kicker}
      </span>
      <h2
        className={`mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl ${
          invert ? "text-white" : "text-[#1A1D23]"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-lg leading-8 ${invert ? "text-white/85" : "text-[#4A5568]"}`}>
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  )
}

function StatsSection({ t }: BelowFoldProps) {
  const stats = [
    { value: 8000, suffix: "", label: t.stat1Sub, text: t.stat1Text, icon: HeartPulse, tone: "heart" },
    { value: 5, suffix: "%", label: t.stat2Sub, text: t.stat2Text, icon: ShieldCheck, tone: "success" },
    { value: 85, suffix: "%", label: t.stat3Sub, text: t.stat3Text, icon: MapPin, tone: "medical" },
    { value: 10, suffix: " min", label: t.stat4Sub, text: t.stat4Text, icon: Clock, tone: "heart" },
  ]

  return (
    <section id="stats" className="relative overflow-hidden bg-white" aria-labelledby="stats-title">
      <div className="absolute left-0 right-0 top-0 h-[48%] rounded-bl-[40px] bg-gradient-to-br from-[#021647] to-[#0E3A82]" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionHeader kicker={t.statsTag} title={t.statsTitle} subtitle={t.statsSubtitle} invert />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map(({ value, suffix, label, text, icon: Icon, tone }) => (
            <motion.div key={label} variants={fadeUp}>
              <Card className="h-full border-gray-200 shadow-[0_8px_30px_rgba(2,22,71,0.12)] hover:shadow-[0_12px_34px_rgba(2,22,71,0.16)]">
                <CardHeader>
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full ${
                      tone === "success"
                        ? "bg-emerald-50 text-[#10B981]"
                        : tone === "medical"
                          ? "bg-blue-50 text-[#0E3A82]"
                          : "bg-red-50 text-[#E63946]"
                    }`}
                  >
                    <Icon size={22} />
                  </div>
                  <p className="font-display text-5xl font-bold text-[#0E3A82]">
                    <NumberTicker value={value} suffix={suffix} />
                  </p>
                  <CardTitle className="text-base">{label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-[#4A5568]">{text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function EnterpriseSection({ t }: BelowFoldProps) {
  const solutions = [
    { Icon: Building2, label: t.navEnterprise, href: t.enterpriseHref },
    { Icon: House, label: t.navParticulier, href: t.particulierHref },
    { Icon: Users, label: t.navAssociation, href: t.associationHref },
  ]

  return (
    <section id="entreprise" className="bg-[#F8F9FC] py-14 sm:py-20" aria-labelledby="enterprise-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="enterprise-title" className="max-w-lg text-balance font-display text-3xl font-bold leading-tight text-[#1A1D23] sm:text-4xl">
            {t.safetyTitle}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#4A5568]">{t.safetyP1}</p>
        </div>
        <ul className="grid gap-3">
          {solutions.map(({ Icon, label, href }) => (
            <li key={href}>
              <Link href={href} className="group flex min-h-16 items-center gap-4 rounded-2xl border border-[#dce4f0] bg-white px-4 py-3 font-semibold text-[#021647] transition-colors hover:border-[#0E3A82] sm:px-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf2f9] text-[#0E3A82]">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="flex-1">{label}</span>
                <ArrowRight size={18} className="shrink-0 text-[#0E3A82] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function BlogSection({ t }: BelowFoldProps) {
  const articles = [
    { tag: t.article1Tag, title: t.article1Title, excerpt: t.article1Excerpt, icon: HeartPulse },
    { tag: t.article2Tag, title: t.article2Title, excerpt: t.article2Excerpt, icon: ShieldCheck },
    { tag: t.article3Tag, title: t.article3Title, excerpt: t.article3Excerpt, icon: Zap },
  ]

  return (
    <section id="blog" className="bg-white py-24" aria-labelledby="blog-title">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader kicker={t.blogTag} title={t.blogTitle} subtitle={t.blogIntro} />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-6 md:grid-cols-3">
          {articles.map(({ tag, title, excerpt, icon: Icon }) => (
            <motion.article key={title} variants={fadeUp}>
              <Card className="h-full">
                <CardHeader>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F9FC] text-[#0E3A82]">
                    <Icon size={22} />
                  </div>
                  <Badge>{tag}</Badge>
                  <CardTitle className="mt-4">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-7 text-[#4A5568]">{excerpt}</p>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function FaqSection({ t }: BelowFoldProps) {
  const faqs = [
    [t.faq1Q, t.faq1A],
    [t.faq2Q, t.faq2A],
    [t.faq3Q, t.faq3A],
    [t.faq4Q, t.faq4A],
    [t.faq5Q, t.faq5A],
  ]

  return (
    <section id="faq" className="bg-[#F8F9FC] py-24" aria-labelledby="faq-title">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader kicker={t.faqTag} title={t.faqTitle} subtitle={t.faqSubtitle} />
        <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
          {faqs.map(([question, answer], index) => (
            <AccordionItem key={question} value={`item-${index}`}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

function ContactStrip({ t }: BelowFoldProps) {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-[#e2e9f3] bg-[#F8F9FC] py-10 sm:py-14" aria-labelledby="contact-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div>
          <h2 id="contact-title" className="font-display text-2xl font-bold text-[#021647] sm:text-3xl">{t.homeContactTitle}</h2>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-[#4A5568]">{t.homeContactText}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={t.contactHref}>{t.heroCta2}<ArrowRight size={16} aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="outline">
            <a href="tel:+41225180936"><Phone size={16} aria-hidden="true" />+41 22 518 09 36</a>
          </Button>
        </div>
      </div>
    </section>
  )
}

function AdvantagesSection({ t }: BelowFoldProps) {
  const items = [
    [ShieldCheck, t.adv1Title, t.adv1Text, "success"],
    [Phone, t.adv2Title, t.adv2Text, "heart"],
    [Wrench, t.adv3Title, t.adv3Text, "medical"],
    [Users, t.adv4Title, t.adv4Text, "success"],
    [BookOpen, t.adv5Title, t.adv5Text, "medical"],
    [CreditCard, t.adv6Title, t.adv6Text, "heart"],
  ]

  return (
    <section id="avantages" className="relative overflow-hidden bg-white" aria-labelledby="adv-title">
      <div className="absolute left-0 right-0 top-0 h-[45%] rounded-bl-[40px] bg-gradient-to-br from-[#021647] to-[#0E3A82]" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionHeader kicker={t.advTag} title={t.advTitle} invert />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([Icon, title, text, tone]) => {
            const IconComponent = Icon as typeof ShieldCheck
            return (
              <motion.div key={title as string} variants={fadeUp}>
                <Card className="h-full border-gray-200 shadow-[0_8px_30px_rgba(2,22,71,0.12)] hover:shadow-[0_12px_34px_rgba(2,22,71,0.16)]">
                  <CardHeader>
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
                        tone === "success"
                          ? "bg-emerald-50 text-[#10B981]"
                          : tone === "medical"
                            ? "bg-blue-50 text-[#0E3A82]"
                            : "bg-red-50 text-[#E63946]"
                      }`}
                    >
                      <IconComponent size={22} />
                    </div>
                    <CardTitle>{title as string}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-7 text-[#4A5568]">{text as string}</p>
                    {Icon === Wrench && (
                      <Link href={maintenancePagePath[t.lang]} className="mt-2 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#0e3a82] hover:underline">
                        {t.lang === "fr" ? "Maintenance de défibrillateur" : "Defibrillator-Wartung"}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export function Footer({ t }: BelowFoldProps) {
  return (
    <footer className="bg-[#021647] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <HeartPulse className="h-7 w-7 text-[#E63946]" />
            <span className="font-display text-2xl font-bold">CardioPro</span>
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/70">{t.footerSlogan}</p>
          <p className="leading-7 text-white/75">{t.footerAbout}</p>
          <Link href={locatorPaths[t.lang]} className="mt-4 inline-block text-sm font-semibold text-white underline">
            {locatorLabels[t.lang]}
          </Link>
        </div>
        <FooterList title={t.footerContactTitle} items={["+41 22 518 09 36", "contact@cardiopro.ch", "Rue du Rhône 14, 1204 Genève", t.hours]} />
        <FooterList title={t.footerWhyTitle} items={[t.footerWhy1, t.footerWhy2, t.footerWhy3, t.footerWhy4, t.footerWhy5, t.footerWhy6]} />
        <div className="rounded-2xl border border-white/15 bg-white/10 p-6">
          <Stethoscope className="mb-4 h-8 w-8 text-white" />
          <p className="font-semibold">{t.footerAdvisorName}</p>
          <p className="mt-2 text-sm text-white/70">{t.footerAdvisorReply}</p>
          <Button asChild className="mt-5 w-full">
            <a href="tel:+41225180936">+41 22 518 09 36</a>
          </Button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footerCopyright}</p>
          <nav className="flex gap-5">
            <a href="#">{t.footerLegal}</a>
            <a href="#">{t.footerCgv}</a>
            <a href="#">{t.footerPrivacy}</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 font-semibold">{title}</h3>
      <ul className="space-y-3 text-sm text-white/70">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
