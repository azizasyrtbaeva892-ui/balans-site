import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict, availableLocales } from "@/content";
import { href, hreflang, isLocale, pageFromSlug, pageKeys, slugs, type Locale, type PageKey } from "@/lib/routes";
import { Shell } from "@/components/Shell";
import { HomePage } from "@/components/pages/HomePage";
import { OutsourcingPage } from "@/components/pages/OutsourcingPage";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { SolutionsPage } from "@/components/pages/SolutionsPage";
import { FintechPage } from "@/components/pages/FintechPage";
import { AboutPage } from "@/components/pages/AboutPage";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { buildJsonLd } from "@/lib/jsonld";
import { site } from "@/config/site";


// Все страницы известны заранее и пререндерятся при сборке.
export const instant = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const l = params.lang as Locale;
  return pageKeys.map((k) => ({ slug: slugs[k][l] ? [slugs[k][l]] : [] }));
}

function resolve(lang: string, slug?: string[]): { locale: Locale; page: PageKey } | null {
  if (!isLocale(lang) || (slug && slug.length > 1)) return null;
  const page = pageFromSlug(lang, slug?.[0] ?? "");
  return page ? { locale: lang, page } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[[...slug]]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const r = resolve(lang, slug);
  if (!r) return {};
  const d = getDict(r.locale);
  const meta = d[r.page].meta;
  const languages: Record<string, string> = {};
  for (const l of availableLocales()) languages[hreflang[l]] = href(l, r.page);
  languages["x-default"] = href("ru", r.page);
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: href(r.locale, r.page), languages },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: "BALANS",
      locale: hreflang[r.locale].replace("-", "_"),
      title: meta.title,
      description: meta.description,
      url: href(r.locale, r.page),
      images: [{ url: "/img/og.png", width: 1200, height: 630, alt: "BALANS" }],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: ["/img/og.png"] },
    ...(site.analytics.gscVerification ? { verification: { google: site.analytics.gscVerification } } : {}),
  };
}

export default async function Page({ params }: PageProps<"/[lang]/[[...slug]]">) {
  const { lang, slug } = await params;
  const r = resolve(lang, slug);
  if (!r) notFound();
  const { locale, page } = r;
  const d = getDict(locale);
  const props = { locale, d };
  const jsonLd = JSON.stringify(buildJsonLd(locale, page, d)).replace(/</g, "\\u003c");
  return (
    <Shell locale={locale} page={page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {page === "home" && <HomePage {...props} />}
      {page === "outsourcing" && <OutsourcingPage {...props} />}
      {page === "services" && <ServicesPage {...props} />}
      {page === "solutions" && <SolutionsPage {...props} />}
      {page === "fintech" && <FintechPage {...props} />}
      {page === "about" && <AboutPage {...props} />}
      {page === "privacy" && <PrivacyPage {...props} />}
    </Shell>
  );
}
