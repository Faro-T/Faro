"use client"

import Link from "next/link"
import { Upload, CheckCircle2, Store, Wallet, Lock, Building2, ArrowDownRight } from "lucide-react"
import { useTranslations } from "next-intl"

const icons = [Upload, CheckCircle2, Store, Wallet, Building2, Lock]

export function FlowSection() {
  const t = useTranslations("flowSection")

  const steps = [
    { icon: icons[0], label: t("steps.0.label"), detail: t("steps.0.detail") },
    { icon: icons[1], label: t("steps.1.label"), detail: t("steps.1.detail") },
    { icon: icons[2], label: t("steps.2.label"), detail: t("steps.2.detail") },
    { icon: icons[3], label: t("steps.3.label"), detail: t("steps.3.detail") },
    { icon: icons[4], label: t("steps.4.label"), detail: t("steps.4.detail") },
    { icon: icons[5], label: t("steps.5.label"), detail: t("steps.5.detail") },
  ]

  return (
    <section id="flujo" className="relative py-24 overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-[hsl(var(--accent))]">
            {t("sectionLabel")}
          </span>
          <h2 className="mt-4 font-display text-balance text-3xl font-bold sm:text-4xl text-foreground">
            {t("title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-4 sm:gap-6">
          {steps.map((step, i) => {
            const useAccent = i === 2 || i === 3
            return (
            <div key={step.label} className="flex items-center">
              <div className={`glass-panel flex flex-col items-center gap-2 p-4 min-w-[140px] sm:min-w-[160px] transition-all hover:shadow-md group ${useAccent ? "hover:border-[hsl(var(--accent))]/30 border-[hsl(var(--accent))]/15 bg-[hsl(var(--accent))]/5" : "hover:border-[hsl(var(--accent))]/25 border-[hsl(var(--accent))]/10 bg-card/90"}`}>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${useAccent ? "bg-[hsl(var(--accent))]/15 text-[hsl(var(--accent))] group-hover:bg-[hsl(var(--accent))]/25" : "bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))] group-hover:bg-[hsl(var(--accent))]/20"}`}>
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="text-center text-sm font-semibold text-foreground">
                  {step.label}
                </span>
                <span className="text-center text-xs text-muted-foreground">
                  {step.detail}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden flex-shrink-0 items-center text-muted-foreground/50 sm:flex">
                  <ArrowDownRight className="h-5 w-5 rotate-[-45deg]" />
                </div>
              )}
            </div>
          )})}
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 sm:hidden">
          {steps.map((_, i) =>
            i < steps.length - 1 ? (
              <div key={i} className="h-4 w-px bg-gradient-to-b from-[hsl(var(--accent))]/40 to-[hsl(var(--accent))]/10" />
            ) : null
          )}
        </div>

        <div className="mt-12 rounded-xl border border-[hsl(var(--accent))]/20 bg-[hsl(var(--accent))]/5 p-6 text-left max-w-2xl mx-auto border-l-4 border-l-[hsl(var(--accent))]">
          <p className="text-sm font-semibold text-[hsl(var(--accent))] mb-2">{t("infoTitle")}</p>
          <p className="text-sm text-muted-foreground">
            {t("infoText")}
          </p>
        </div>

        <div className="mt-10 text-center">
          <Link href="/app" className="btn-accent inline-flex gap-2">
            {t("tryApp")}
            <ArrowDownRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
