export const LANGS = ["es", "en"] as const;

export type Lang = (typeof LANGS)[number];

/** A value that exists in both languages. */
export type Localized<T = string> = Record<Lang, T>;

export function pick<T>(value: Localized<T>, lang: Lang): T {
  return value[lang];
}

export function formatDate(isoDate: string, lang: Lang): string {
  const locale = lang === "es" ? "es-ES" : "en-US";
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
