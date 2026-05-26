"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Globe } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { ConnectWalletButton } from "@/components/wallet/connect-wallet-button"
import { AuthSignedIn, AuthSignedOut } from "@/components/auth/auth-gates"
import {
  AuthSignInButton,
  AuthSignUpButton,
  AuthUserButton,
} from "@/components/auth/auth-buttons"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const t = useTranslations("nav")
  const locale = useLocale()
  const [open, setOpen] = useState(false)
  const [currentLocale, setCurrentLocale] = useState(locale)

  useEffect(() => {
    setCurrentLocale(locale)
  }, [locale])

  const switchLocale = () => {
    const next = currentLocale === "es" ? "en" : "es"
    localStorage.setItem("NEXT_LOCALE", next)
    document.cookie = `NEXT_LOCALE=${next};path=/;max-age=31536000`
    setCurrentLocale(next)
    window.location.reload()
  }

  const navLinks = [
    { href: "#features", label: t("features") },
    { href: "#flujo", label: t("flow") },
    { href: "#comparison", label: t("comparison") },
  ]

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[hsl(var(--accent))]/15 bg-[hsl(var(--background))]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/Farologo.svg"
            alt="Faro"
            width={36}
            height={36}
            className="h-8 w-auto"
            priority
          />
          <span className="font-display text-xl font-bold text-foreground">Faro</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {/* Language switcher */}
          <button
            onClick={switchLocale}
            className="flex items-center gap-1.5 rounded-lg border border-[hsl(var(--accent))]/20 px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:border-[hsl(var(--accent))]/40 hover:text-foreground transition-colors"
            title={currentLocale === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{currentLocale === "es" ? "EN" : "ES"}</span>
          </button>

          <AuthSignedOut>
            <AuthSignInButton mode="modal">
              <Button variant="ghost" size="sm">
                {t("signIn")}
              </Button>
            </AuthSignInButton>
            <AuthSignUpButton mode="modal">
              <Button size="sm">{t("signUp")}</Button>
            </AuthSignUpButton>
          </AuthSignedOut>
          <AuthSignedIn>
            <Button variant="outline" size="sm" asChild>
              <Link href="/app">{t("dashboard")}</Link>
            </Button>
            <ConnectWalletButton
              label={t("enter")}
              redirectOnConnect
              variant="outline"
            />
            <AuthUserButton afterSignOutUrl="/" />
          </AuthSignedIn>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-muted-foreground md:hidden"
          aria-label={t("toggleMenu")}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4 px-6 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            {/* Mobile language switcher */}
            <button
              onClick={switchLocale}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Globe className="h-4 w-4" />
              {currentLocale === "es" ? "English" : "Español"}
            </button>
            <div className="flex flex-col gap-3 border-t border-border/40 pt-4">
              <AuthSignedOut>
                <AuthSignInButton mode="modal">
                  <Button variant="outline" className="w-full">
                    {t("signIn")}
                  </Button>
                </AuthSignInButton>
                <AuthSignUpButton mode="modal">
                  <Button className="w-full">{t("signUp")}</Button>
                </AuthSignUpButton>
              </AuthSignedOut>
              <AuthSignedIn>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/app">{t("dashboard")}</Link>
                </Button>
                <ConnectWalletButton
                  label={t("enter")}
                  redirectOnConnect
                  variant="primary"
                />
                <div className="flex justify-center">
                  <AuthUserButton afterSignOutUrl="/" />
                </div>
              </AuthSignedIn>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
