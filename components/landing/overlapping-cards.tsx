"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useTranslations } from "next-intl"

export function OverlappingCards() {
  const t = useTranslations("overlappingCards")

  const sampleInvoices = [
    { id: t("invoices.0.id"), debtor: t("invoices.0.debtor"), amount: t("invoices.0.amount"), rate: t("invoices.0.rate"), term: t("invoices.0.term") },
    { id: t("invoices.1.id"), debtor: t("invoices.1.debtor"), amount: t("invoices.1.amount"), rate: t("invoices.1.rate"), term: t("invoices.1.term") },
    { id: t("invoices.2.id"), debtor: t("invoices.2.debtor"), amount: t("invoices.2.amount"), rate: t("invoices.2.rate"), term: t("invoices.2.term") },
  ]

  return (
    <section className="relative py-20 overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-balance text-2xl font-bold sm:text-3xl text-foreground">
            {t("title")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>
        <div className="flex justify-center">
          <div className="relative flex flex-wrap justify-center gap-4 md:gap-0">
            {sampleInvoices.map((inv, i) => (
              <div
                key={inv.id}
                className={`glass-panel w-[280px] flex-shrink-0 p-5 transition-all hover:shadow-lg ${i === 1 ? "hover:border-[hsl(var(--accent))]/30 border-[hsl(var(--accent))]/15" : "hover:border-[hsl(var(--accent))]/20"}`}
                style={{
                  transform: i === 0 ? "rotate(-2deg)" : i === 1 ? "rotate(1deg) translateY(-6px)" : "rotate(-1deg) translateY(4px)",
                  zIndex: i === 1 ? 10 : 5 - i,
                  marginLeft: i > 0 ? "-24px" : 0,
                }}
              >
                <p className="text-xs font-mono font-semibold text-[hsl(var(--accent))]">{inv.id}</p>
                <p className="mt-2 font-display text-lg font-bold text-foreground">{inv.debtor}</p>
                <p className={`mt-1 text-2xl font-display font-bold ${i === 1 ? "text-[hsl(var(--accent))]" : "text-foreground"}`}>{inv.amount}</p>
                <div className="mt-3 flex justify-between text-sm text-muted-foreground">
                  <span>{inv.rate} desc.</span>
                  <span>{inv.term}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/app/market"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--accent))] hover:underline"
          >
            {t("viewAll")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
