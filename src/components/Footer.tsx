"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/content/site";

// The year is read from the browser clock without triggering a hydration
// mismatch: React renders the server snapshot (2026) during hydration and
// then switches to the client one.
const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const { t } = useLanguage();
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);

  return (
    <footer className="border-t-2 border-ink bg-ink px-6 py-6 text-paper sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-3 font-mono text-[10px] uppercase tracking-widest text-paper/60 sm:flex-row sm:items-center">
        <p>
          © {year} {site.name} / {t.footer.rights}
        </p>
        <p>{t.footer.made}</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 border border-paper/40 px-2 py-1 transition-colors hover:border-vermilion hover:text-vermilion"
        >
          <ArrowUp size={11} />
          {t.common.backToTop}
        </a>
      </div>
    </footer>
  );
}
