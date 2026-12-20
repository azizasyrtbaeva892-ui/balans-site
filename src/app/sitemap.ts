import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { href, hreflang, locales, pageKeys } from "@/lib/routes";

const priority: Record<(typeof pageKeys)[number], number> = {
  home: 1,
  outsourcing: 0.9,
  services: 0.9,
  solutions: 0.8,
  fintech: 0.8,
  about: 0.7,
  privacy: 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((page) =>
    locales.map((locale) => ({
      url: site.url + href(locale, page),
      changeFrequency: page === "privacy" ? ("yearly" as const) : ("monthly" as const),
      priority: priority[page],
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [hreflang[l], site.url + href(l, page)])),
          "x-default": site.url + href("ru", page),
        },
      },
    })),
  );
}
