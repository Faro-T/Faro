"use client"

import { FileText, Landmark, ShieldCheck, Clock, BarChart3, Globe } from "lucide-react"
import { useTranslations } from "next-intl"

const iconMap: Record<string, React.ComponentType<any>> = {
  FileText, Landmark, ShieldCheck, Clock, BarChart3, Globe,
}

// Map feature index to icon
const icons = [FileText, Clock, ShieldCheck, BarChart3, Landmark, Globe]

export function Features() {
  const t = useTranslations("features")

  const features = [
    {
      icon: icons[0],
      title: t("items.0.title"),
      description: t("items.0.description"),
    },
    {
      icon: icons[1],
      title: t("items.1.title"),
      description: t("items.1.description"),
    },
    {
      icon: icons[2],
      title: t("items.2.title"),
      description: t("items.2.description"),
    },
    {
      icon: icons[3],
      title: t("items.3.title"),
      description: t("items.3.description"),
    },
    {
      icon: icons[4],
      title: t("items.4.title"),
      description: t("items.4.description"),
    },
    {
      icon: icons[5],
      title: t("items.5.title"),
      description: t("items.5.description"),
    },
  ]

  const comparison = [
    {
      feature: t("comparisonRows.0.feature"),
      faro: t("comparisonRows.0.faro"),
      bank: t("comparisonRows.0.bank"),
    },
    {
      feature: t("comparisonRows.1.feature"),
      faro: t("comparisonRows.1.faro"),
      bank: t("comparisonRows.1.bank"),
    },
    {
      feature: t("comparisonRows.2.feature"),
      faro: t("comparisonRows.2.faro"),
      bank: t("comparisonRows.2.bank"),
    },
    {
      feature: t("comparisonRows.3.feature"),
      faro: t("comparisonRows.3.faro"),
      bank: t("comparisonRows.3.bank"),
    },
    {
      feature: t("comparisonRows.4.feature"),
      faro: t("comparisonRows.4.faro"),
      bank: t("comparisonRows.4.bank"),
    },
  ]

  return (
    <section id="features" className="relative py-24 bg-background">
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

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const useAccent = i % 2 === 1
            return (
            <div
              key={feature.title}
              className={`glass-panel group p-6 transition-all hover:shadow-md ${useAccent ? "hover:border-[hsl(var(--accent))]/25" : "hover:border-[hsl(var(--accent))]/20"}`}
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${useAccent ? "bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))] group-hover:bg-[hsl(var(--accent))]/20" : "bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))] group-hover:bg-[hsl(var(--accent))]/20"}`}>
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          )})}
        </div>

        <div id="comparison" className="mt-24">
          <div className="text-center">
            <h3 className="font-display text-balance text-2xl font-bold sm:text-3xl">
              {t("comparisonTitle")}
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
              {t("comparisonSubtitle")}
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-lg border border-border">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                    {t("aspect")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--accent))]">
                    Faro
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                    {t("bank")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={
                      i < comparison.length - 1 ? "border-b border-border" : ""
                    }
                  >
                    <td className="px-6 py-4 text-sm text-foreground">{row.feature}</td>
                    <td className="px-6 py-4 text-sm font-medium text-[hsl(var(--accent))]">{row.faro}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{row.bank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
