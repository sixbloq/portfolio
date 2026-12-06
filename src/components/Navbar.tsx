"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { site } from "@/content/site";
import type { Lang } from "@/lib/i18n";

const LANGS: Lang[] = ["es", "en"];

function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="flex items-center border-2 border-ink font-mono text-[11px]"
      role="group"
      aria-label="Language / Idioma"
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-2.5 py-1 font-bold transition-colors ${
            lang === code
              ? "bg-ink text-paper"
              : "bg-paper text-ink hover:bg-vermilion hover:text-paper"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const { t } = useLanguage();
  const { theme, toggle } = useTheme();
  const label = theme === "dark" ? t.theme.toLight : t.theme.toDark;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="border-2 border-ink bg-paper p-1.5 text-ink transition-colors hover:bg-ink hover:text-paper"
    >
      {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  );
}

export function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#sobre-mi", label: t.nav.about },
    { href: "/#proyectos", label: t.nav.projects },
    { href: "/#ciberseguridad", label: t.nav.security },
    { href: "/#experiencia", label: t.nav.experience },
    { href: "/#blog", label: t.nav.blog },
    { href: "/#contacto", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper transition-shadow duration-200 ${
        scrolled ? "hard-shadow-sm" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
        <Link
          href="/#top"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="jp flex h-9 w-9 items-center justify-center border-2 border-ink bg-ink text-lg font-bold text-paper transition-colors group-hover:bg-vermilion">
            六
          </span>
          <span className="font-mono text-sm font-bold uppercase tracking-tight">
            {site.handle}
          </span>
        </Link>

        <div className="hidden items-center gap-5 md:flex">
          <ul className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="border-b-2 border-transparent pb-0.5 transition-colors hover:border-vermilion hover:text-vermilion"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="border-2 border-ink bg-paper p-1.5 transition-colors hover:bg-ink hover:text-paper"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t-2 border-ink bg-paper px-6 py-4 md:hidden">
          <ul className="flex flex-col font-mono text-xs uppercase tracking-wider">
            {links.map((link) => (
              <li key={link.href} className="border-b border-ink/20 last:border-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-1 py-3 transition-colors hover:text-vermilion"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
