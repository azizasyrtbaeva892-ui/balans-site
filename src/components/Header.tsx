"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { site } from "@/config/site";
import { href, type Locale, type PageKey } from "@/lib/routes";
import type { Dict } from "@/content";
import { Logo } from "./ui";
import { saveLangScroll } from "./ScrollManager";

type Props = { locale: Locale; page: PageKey; t: Dict["common"] };

export function Header({ locale, page, t }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const sub = [
    { label: t.nav.outsourcing, note: t.nav.outsourcingNote, to: href(locale, "outsourcing") },
    { label: t.nav.allServices, note: t.nav.allServicesNote, to: href(locale, "services") },
    { label: t.nav.solutions, note: t.nav.solutionsNote, to: href(locale, "solutions") },
    { label: t.nav.fintech, note: t.nav.fintechNote, to: href(locale, "fintech") },
  ];
  const servicesActive = page === "outsourcing" || page === "services" || page === "solutions" || page === "fintech";

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div className={`flex shrink-0 items-center rounded-full border border-line p-0.5 text-[0.8125rem] font-semibold ${className}`}>
      {(["ru", "ky"] as const).map((l) => (
        <Link
          key={l}
          href={href(l, page)}
          scroll={false}
          onClick={() => l !== locale && saveLangScroll(href(l, page))}
          hrefLang={l === "ru" ? "ru-KG" : "ky-KG"}
          aria-current={l === locale ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            l === locale ? "bg-navy text-white" : "text-navy hover:bg-navy-50"
          }`}
        >
          {l === "ru" ? "RU" : "KG"}
        </Link>
      ))}
    </div>
  );

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-[border-color,box-shadow] ${
        scrolled ? "border-line shadow-[0_6px_24px_-18px_rgb(15_39_71/0.5)]" : "border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        {t.skipToContent}
      </a>
      <div className="container-x flex h-[68px] items-center gap-4 lg:h-[76px] xl:gap-5">
        <Logo href={href(locale, "home")} alt={t.logoAlt} />

        <nav aria-label="Main" className="ml-2 hidden items-center gap-0.5 whitespace-nowrap lg:flex xl:ml-4">
          <div className="group relative">
            <Link
              href={href(locale, "services")}
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors hover:text-red ${servicesActive ? "text-red" : "text-navy"}`}
            >
              {t.nav.services}
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
            </Link>
            <div className="invisible absolute left-0 top-full w-[340px] translate-y-1 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <ul className="card overflow-hidden p-2">
                {sub.map((s) => (
                  <li key={s.to}>
                    <Link href={s.to} className="block rounded-xl px-4 py-3 transition-colors hover:bg-navy-50">
                      <span className="block font-semibold text-navy">{s.label}</span>
                      <span className="block text-sm text-muted">{s.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link
            href={href(locale, "about")}
            className={`rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors hover:text-red ${page === "about" ? "text-red" : "text-navy"}`}
          >
            {t.nav.about}
          </Link>
          <Link href={href(locale, "about", "kontakty")} className="rounded-full px-3 py-2 text-[0.95rem] font-medium text-navy transition-colors hover:text-red">
            {t.nav.contacts}
          </Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <LangSwitch className="hidden sm:flex" />
          <a href={`tel:${site.phoneRaw}`} data-track="click_phone" className="hidden shrink-0 items-center gap-2 whitespace-nowrap font-semibold text-navy hover:text-red xl:flex">
            <Phone className="h-4 w-4 text-red" aria-hidden="true" />
            {site.phone}
          </a>
          <Link href="#zayavka" data-track="cta_click" className="btn-primary hidden shrink-0 whitespace-nowrap !min-h-11 !px-5 text-[0.9rem] md:inline-flex">
            {t.cta.consult}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-navy lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu: вне <header>, т.к. backdrop-filter шапки ломает position: fixed у потомков */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[68px] z-[45] overflow-y-auto bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col py-6">
          <p className="eyebrow mb-2">{t.nav.services}</p>
          <ul className="divide-y divide-line border-b border-line">
            {sub.map((s) => (
              <li key={s.to}>
                <Link href={s.to} className="block py-4">
                  <span className="block font-display text-xl font-semibold text-navy">{s.label}</span>
                  <span className="block text-sm text-muted">{s.note}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href={href(locale, "about")} className="block py-4 font-display text-xl font-semibold text-navy">
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "about", "kontakty")} onClick={() => setOpen(false)} className="block py-4 font-display text-xl font-semibold text-navy">
                {t.nav.contacts}
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex items-center justify-between">
            <LangSwitch />
            <a href={`tel:${site.phoneRaw}`} data-track="click_phone" className="whitespace-nowrap font-semibold text-navy">
              {site.phone}
            </a>
          </div>
          <Link href="#zayavka" onClick={() => setOpen(false)} className="btn-primary mt-auto w-full">
            {t.cta.consult}
          </Link>
        </nav>
      </div>
    </>
  );
}
