"use client"

import { Upload, ScanLine, Coins, Banknote } from "lucide-react"
import { useTranslations } from "next-intl"

const icons = [Upload, ScanLine, Coins, Banknote]

export function HowItWorks() {
  const t = useTranslations("howItWorks")

  const steps = [
    {
      icon: icons[0],
      number: t("steps.0.number"),
      title: t("steps.0.title"),
      description: t("steps.0.description"),
    },
    {
      icon: icons[1],
      number: t("steps.1.number"),
      title: t("steps.1.title"),
      description: t("steps.1.description"),
    },
    {
      icon: icons[2],
      number: t("steps.2.number"),
      title: t("steps.2.title"),
      description: t("steps.2.description"),
    },
    {
      icon: icons[3],
      number: t("steps.3.number"),
      title: t("steps.3.title"),
      description: t("steps.3.description"),
    },
  ]

  return (
    <section id="how-it-works" className="relative py-24 bg-background">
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

        <div className="relative mt-16">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent md:left-1/2 md:block" />

          <div className="flex flex-col gap-12">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <div
                    className={`glass-panel p-6 md:p-8 ${
                      i % 2 === 0 ? "md:mr-12" : "md:ml-12"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">
                          Paso {step.number}
                        </span>
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="absolute left-8 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[hsl(var(--accent))] bg-background md:left-1/2 md:block" />

                <div className="hidden flex-1 md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
