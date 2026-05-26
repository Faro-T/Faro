"use client"

import Link from "next/link"
import Image from "next/image"
import { useTranslations } from "next-intl"

export function Footer() {
  const t = useTranslations("footer")
  const tn = useTranslations("nav")

  const links = [
    { label: tn("features"), href: "#features" },
    { label: tn("flow"), href: "#flujo" },
    { label: tn("comparison"), href: "#comparison" },
  ]

  return (
    <footer className="border-t border-[hsl(var(--accent))]/15 bg-card/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2">
          <Image
            src="/Farologo.svg"
            alt="Faro"
            width={28}
            height={28}
            className="h-7 w-auto"
          />
          <span className="font-display text-lg font-bold text-foreground">Faro</span>
        </div>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/app"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("app")}
          </Link>
        </div>

        <p className="text-xs text-muted-foreground">
          {t("copyright", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  )
}
