"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Leadership", href: "/#leadership" },
  { label: "eSANGGUNI", href: "/#platform" },
  { label: "Ordinances", href: "/#ordinances" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/#contact" },
];

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || '';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-[var(--shadow-gov)] backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo / Title */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/pitogo-seal.png"
            alt="Pitogo Seal"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-contain"
          />
          <div className="hidden sm:block">
            <p
              className={`text-base font-bold leading-tight transition-colors ${
                scrolled ? "text-gov-navy" : "text-white"
              }`}
            >
              Municipality of Pitogo
            </p>
            <p
              className={`text-xs leading-tight transition-colors ${
                scrolled ? "text-gov-navy-light" : "text-white/70"
              }`}
            >
              Province of Quezon
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                scrolled
                  ? "text-gov-navy/70 hover:bg-gov-blue-light hover:text-gov-navy"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleTheme}
            className={`ml-2 flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
              scrolled
                ? "text-gov-navy/70 hover:bg-gov-blue-light hover:text-gov-navy"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <Link
            href={`${APP_URL}/sign-in`}
            className="ml-3 inline-flex h-9 items-center rounded-lg bg-gov-gold px-5 text-sm font-semibold text-gov-navy-deep transition-all hover:bg-gov-gold/90 hover:shadow-md"
          >
            Staff Login
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`rounded-lg p-2.5 md:hidden transition-colors active:scale-95 ${
            scrolled ? "text-gov-navy hover:bg-gov-blue-light" : "text-white hover:bg-white/10"
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-gov-navy-deep/98 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <Link
              href={`${APP_URL}/sign-in`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-gov-gold px-5 text-sm font-semibold text-gov-navy-deep transition-all hover:bg-gov-gold/90"
            >
              Staff Login
            </Link>
            <button
              onClick={toggleTheme}
              className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/20 px-5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
