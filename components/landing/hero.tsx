"use client"

import Image from "next/image"
import { Shield, Sparkles, TrendingUp } from "lucide-react"
import { useTranslations } from "next-intl"
import { ConnectWalletButton } from "@/components/wallet/connect-wallet-button"

export function Hero() {
  const t = useTranslations("hero")

  const stats = [
    { value: "$2.4M", label: t("stats.0.label") },
    { value: "340+", label: t("stats.1.label") },
    { value: "< 48h", label: t("stats.2.label") },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-background">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, hsl(var(--beacon-glow) / 0.25), transparent 70%)",
        }}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-[hsl(var(--accent))]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex justify-center">
            <div className="animate-hero-logo-glow relative rounded-2xl p-1">
              <Image
                src="/Farologo.svg"
                alt="Faro"
                width={120}
                height={120}
                className="h-20 w-auto sm:h-24 md:h-28 drop-shadow-lg"
                priority
              />
            </div>
          </div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--accent))]/40 bg-[hsl(var(--accent))]/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-[hsl(var(--accent))]" />
            <span className="text-sm font-medium text-[hsl(var(--accent))]">
              {t("poweredBy")}
            </span>
          </div>

          <h1 className="font-display text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            {t("title1")}{" "}
            <span className="bg-gradient-to-r from-[hsl(var(--accent))] via-[hsl(var(--accent))] to-[hsl(var(--accent))]/90 bg-clip-text text-transparent">
              {t("title2")}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {t("subtitle")}
          </p>

          <div className="absolute right-[8%] top-[52%] hidden rounded-lg border border-[hsl(var(--accent))]/30 bg-card/90 px-3 py-2 shadow-lg backdrop-blur sm:block">
            <span className="text-xs font-semibold text-[hsl(var(--accent))]">{t("secureEscrow")}</span>
          </div>
          <div className="absolute left-[8%] top-[45%] hidden rounded-lg border border-[hsl(var(--accent))]/30 bg-card/90 px-3 py-2 shadow-lg backdrop-blur md:block">
            <span className="text-xs font-semibold text-[hsl(var(--accent))]">{t("liquidity48h")}</span>
          </div>
          <div className="absolute right-[12%] bottom-[28%] hidden rounded-lg border border-[hsl(var(--accent))]/30 bg-card/90 px-3 py-2 shadow-lg backdrop-blur lg:block">
            <span className="text-xs font-semibold text-[hsl(var(--accent))]">{t("discount8to10")}</span>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <ConnectWalletButton
              label={t("cta")}
              redirectOnConnect
              variant="primary"
            />
            <a href="#flujo" className="btn-secondary text-base">
              {t("viewFlow")}
            </a>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`glass-panel px-8 py-6 text-center ${i === 1 ? "border-[hsl(var(--accent))]/30 bg-[hsl(var(--accent))]/10" : "border-[hsl(var(--accent))]/15 bg-card/90"}`}
              >
                <p className={`font-display text-3xl font-bold ${i === 1 ? "text-[hsl(var(--accent))]" : "text-foreground"}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[hsl(var(--accent))]" />
              <span className="text-sm font-medium">{t("onChainBacking")}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[hsl(var(--accent))]" />
              <span className="text-sm font-medium">{t("clearReturns")}</span>
            </div>
          </div>

          <section
            id="hero-visual"
            className="mt-20 w-full max-w-5xl mx-auto"
            aria-label="Visualización"
          >
            <div className="relative min-h-[280px] sm:min-h-[320px] rounded-2xl border border-[hsl(var(--accent))]/20 bg-card/80 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4 text-muted-foreground">
                  <div className="h-24 w-24 rounded-xl border-2 border-dashed border-[hsl(var(--accent))]/30 flex items-center justify-center bg-card">
                    <Image
                      src="/Farologo.svg"
                      alt=""
                      width={64}
                      height={64}
                      className="opacity-60"
                    />
                  </div>
                  <p className="text-sm font-medium">{t("visualSpace")}</p>
                  <p className="text-xs max-w-sm text-center">
                    {t("visualDesc")}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
