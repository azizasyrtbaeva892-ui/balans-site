import type { ReactNode } from "react";
import type { Locale, PageKey } from "@/lib/routes";
import { getDict } from "@/content";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingContact } from "./FloatingContact";

export function Shell({ locale, page, children }: { locale: Locale; page: PageKey; children: ReactNode }) {
  const t = getDict(locale).common;
  return (
    <>
      <Header locale={locale} page={page} t={t} />
      <main id="main">{children}</main>
      <Footer locale={locale} t={t} />
      <FloatingContact t={t} />
    </>
  );
}
