/**
 * Структурированные данные Schema.org (JSON-LD).
 * Только реальные данные из config/site.ts и текстов: без рейтингов, отзывов и цен.
 */
import { site } from "@/config/site";
import type { Dict } from "@/content";
import { href, hreflang, type Locale, type PageKey } from "./routes";

const abs = (path: string) => site.url + path;
const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;
const PERSON_ID = `${site.url}/#chief-accountant`;

function organization(locale: Locale, d: Dict) {
  const [opens, closes] = site.hours.split(/[–-]/).map((s) => s.trim());
  return {
    "@type": ["AccountingService", "LocalBusiness"],
    "@id": ORG_ID,
    name: site.brand,
    url: abs(href(locale, "home")),
    logo: abs("/img/logo-full.png"),
    image: abs("/img/og.png"),
    description: d.home.meta.description,
    telephone: site.phoneRaw,
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: locale === "ky" ? "Суванбердиев көч., 70" : site.address.street,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    areaServed: { "@type": "City", name: site.address.city },
    // Дни недели не уточнены, поэтому указываем только часы без dayOfWeek.
    ...(opens && closes ? { openingHoursSpecification: { "@type": "OpeningHoursSpecification", opens, closes } } : {}),
    sameAs: [site.instagram],
    employee: { "@id": PERSON_ID },
    knowsLanguage: ["ru", "ky"],
  };
}

function person(locale: Locale, d: Dict) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.chiefAccountant[locale],
    jobTitle: d.about.person.role,
    image: abs(site.chiefAccountant.photo),
    worksFor: { "@id": ORG_ID },
  };
}

function breadcrumbs(locale: Locale, page: PageKey, d: Dict) {
  const items = [{ name: d.common.breadcrumbsHome, url: abs(href(locale, "home")) }];
  if (page !== "home") items.push({ name: d[page].crumb, url: abs(href(locale, page)) });
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(href(locale, page))}#breadcrumbs`,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

function service(name: string, description: string, url: string) {
  return {
    "@type": "Service",
    name,
    description,
    url,
    serviceType: name,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "City", name: site.address.city },
  };
}

function faq(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function buildJsonLd(locale: Locale, page: PageKey, d: Dict) {
  const url = abs(href(locale, page));
  const meta = d[page].meta;
  const graph: Record<string, unknown>[] = [
    organization(locale, d),
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: abs(href(locale, "home")),
      name: site.brand,
      inLanguage: hreflang[locale],
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": page === "about" ? "AboutPage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: hreflang[locale],
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${url}#breadcrumbs` },
    },
    breadcrumbs(locale, page, d),
  ];

  if (page === "home") {
    graph.push(person(locale, d), faq(d.home.faq.items));
  }
  if (page === "about") graph.push(person(locale, d));
  if (page === "outsourcing") {
    graph.push(service(d.outsourcing.hero.h1, d.outsourcing.meta.description, url), faq(d.outsourcing.faq.items));
  }
  if (page === "fintech") graph.push(service(d.fintech.hero.h1, d.fintech.meta.description, url));
  if (page === "services") {
    for (const b of d.services.blocks) graph.push(service(b.h2, b.solution, `${url}#${b.id}`));
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
