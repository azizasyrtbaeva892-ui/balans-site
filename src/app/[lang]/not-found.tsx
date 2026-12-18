import Link from "next/link";
import { lang } from "next/root-params";
import { href, isLocale } from "@/lib/routes";
import { Shell } from "@/components/Shell";
import { SplitCircle } from "@/components/ui";

const text = {
  ru: { title: "Страница не найдена", lead: "Возможно, адрес изменился или в ссылке ошибка. Начните с главной или выберите нужный раздел.", home: "На главную", services: "Услуги" },
  ky: { title: "Бет табылган жок", lead: "Дарек өзгөргөн же шилтемеде ката болушу мүмкүн. Башкы беттен баштаңыз же керектүү бөлүмдү тандаңыз.", home: "Башкы бетке", services: "Кызматтар" },
} as const;

export default async function NotFound() {
  const l = await lang();
  const locale = isLocale(l) ? l : "ru";
  const t = text[locale];
  return (
    <Shell locale={locale} page="home">
      <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
        <SplitCircle variant="line" className="pointer-events-none absolute -right-24 top-6 h-[420px] w-[420px] text-navy/15" />
        <div className="container-x relative">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold text-navy sm:text-5xl">{t.title}</h1>
          <p className="lead mt-5 max-w-xl">{t.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href(locale, "home")} className="btn-primary">{t.home}</Link>
            <Link href={href(locale, "services")} className="btn-outline">{t.services}</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
