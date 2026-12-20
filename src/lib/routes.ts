export const locales = ["ru", "ky"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

export const pageKeys = ["home", "outsourcing", "services", "solutions", "fintech", "about", "privacy"] as const;
export type PageKey = (typeof pageKeys)[number];

/** Слаги страниц по языкам. Пустая строка = главная. */
export const slugs: Record<PageKey, Record<Locale, string>> = {
  home: { ru: "", ky: "" },
  outsourcing: { ru: "buhgalterskiy-autsorsing", ky: "buhgalterdik-autsorsing" },
  services: { ru: "uslugi", ky: "kyzmattar" },
  solutions: { ru: "resheniya-dlya-biznesa", ky: "biznes-uchun-chechimder" },
  fintech: { ru: "fintekh", ky: "fintekh" },
  about: { ru: "o-kompanii", ky: "kompaniya-zhonundo" },
  privacy: { ru: "politika-konfidencialnosti", ky: "kupuyaluuluk-sayasaty" },
};

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function href(locale: Locale, page: PageKey, hash?: string) {
  const s = slugs[page][locale];
  return `/${locale}/${s ? s + "/" : ""}${hash ? "#" + hash : ""}`;
}

export function pageFromSlug(locale: Locale, slug: string): PageKey | undefined {
  return pageKeys.find((k) => slugs[k][locale] === slug);
}

export const hreflang: Record<Locale, string> = { ru: "ru-KG", ky: "ky-KG" };
