"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"

export function TrustedBy() {
  const t = useTranslations("trustedBy")

  const partners = [
    { name: t("partners.0.name"), href: "https://stellar.org", label: t("partners.0.label") },
    { name: t("partners.1.name"), href: "https://trustlesswork.com", label: t("partners.1.label") },
  ]

  return (
    <section className="relative py-16 border-t border-[hsl(var(--accent))]/15 bg-card/30">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground mb-8">
          {t("sectionLabel")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10">
          {partners.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[hsl(var(--accent))]/20 bg-card px-8 py-4 font-display text-lg font-bold text-foreground transition-colors hover:border-[hsl(var(--accent))]/30 hover:bg-[hsl(var(--accent))]/5"
            >
              {p.label}
            </Link>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {t("footerText")}
        </p>
      </div>
    </section>
  )
}
