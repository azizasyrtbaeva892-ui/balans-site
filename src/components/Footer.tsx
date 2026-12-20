import Link from "next/link";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { site, waLink } from "@/config/site";
import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { InstagramIcon as Instagram, Logo, SplitCircle, WhatsAppIcon } from "./ui";

export function Footer({ locale, t }: { locale: Locale; t: Dict["common"] }) {
  const pages = [
    { label: t.breadcrumbsHome, to: href(locale, "home") },
    { label: t.nav.outsourcing, to: href(locale, "outsourcing") },
    { label: t.nav.services, to: href(locale, "services") },
    { label: t.nav.solutions, to: href(locale, "solutions") },
    { label: t.nav.fintech, to: href(locale, "fintech") },
    { label: t.nav.about, to: href(locale, "about") },
  ];
  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-28 text-white/75 lg:pb-0">
      <SplitCircle variant="light" className="pointer-events-none absolute -bottom-40 -right-40 h-[480px] w-[480px]" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo href={href(locale, "home")} alt={t.logoAlt} light />
          <p className="mt-5 max-w-xs">{t.footer.tagline}</p>
          <div className="mt-6 flex gap-3">
            <a href={waLink(t.whatsappText)} target="_blank" rel="noopener" data-track="click_whatsapp" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:bg-white/10">
              <WhatsAppIcon />
            </a>
            <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:bg-white/10">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
        <nav aria-label={t.footer.pagesTitle}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white">{t.footer.pagesTitle}</p>
          <ul className="space-y-1">
            {pages.map((p) => (
              <li key={p.to}>
                <Link href={p.to} className="inline-block py-1.5 hover:text-white">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white">{t.footer.contactsTitle}</p>
          <address className="space-y-3 not-italic">
            <p className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-red" aria-hidden="true" />{site.address[locale]}</p>
            <p className="flex gap-3"><Phone className="mt-1 h-4 w-4 shrink-0 text-red" aria-hidden="true" /><a href={`tel:${site.phoneRaw}`} data-track="click_phone" className="font-semibold text-white hover:underline">{site.phone}</a></p>
            {site.email && (
              <p className="flex gap-3"><Mail className="mt-1 h-4 w-4 shrink-0 text-red" aria-hidden="true" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></p>
            )}
            <p className="flex gap-3"><Clock className="mt-1 h-4 w-4 shrink-0 text-red" aria-hidden="true" />{t.footer.hoursLabel}: {site.hours}</p>
            <p className="flex gap-3"><Instagram className="mt-1 h-4 w-4 shrink-0 text-red" aria-hidden="true" /><a href={site.instagram} target="_blank" rel="noopener" className="hover:text-white">{site.instagramHandle}</a></p>
          </address>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.copyrightYear} BALANS. {t.footer.rights}</p>
          <Link href={href(locale, "privacy")} className="inline-block py-2 hover:text-white">{t.footer.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
