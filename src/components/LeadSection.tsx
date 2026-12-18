import { site } from "@/config/site";
import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { LeadForm } from "./LeadForm";
import { SplitCircle } from "./ui";

/** Финальный CTA-блок с формой. id="zayavka" — сюда ведут кнопки «Получить консультацию». */
export function LeadSection({
  locale,
  t,
  variant = "consult",
  title,
  text,
  page,
}: {
  locale: Locale;
  t: Dict["common"];
  variant?: "consult" | "offer";
  title?: string;
  text?: string;
  page: string;
}) {
  const f = variant === "consult" ? t.forms.consult : t.forms.offer;
  return (
    <section id="zayavka" className="relative overflow-hidden bg-navy py-16 sm:py-24">
      <SplitCircle variant="light" className="pointer-events-none absolute -left-32 top-1/2 h-[560px] w-[560px] -translate-y-1/2 opacity-70" />
      <div className="container-x relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div className="text-white">
          <p className="eyebrow mb-4 !text-white/70">BALANS</p>
          <h2 className="h2 !text-white">{title ?? f.title}</h2>
          <p className="mt-5 text-lg text-white/75">{text ?? f.text}</p>
          <dl className="mt-8 hidden space-y-3 text-white/80 lg:block">
            <div className="flex gap-3">
              <dt className="sr-only">Phone</dt>
              <dd><a href={`tel:${site.phoneRaw}`} data-track="click_phone" className="font-display text-2xl font-semibold text-white">{site.phone}</a></dd>
            </div>
            <div className="flex gap-3">
              <dt className="sr-only">Address</dt>
              <dd>{site.address[locale]} · {site.hours}</dd>
            </div>
          </dl>
        </div>
        <div className="relative rounded-[1.5rem] bg-white p-6 shadow-[var(--shadow-lift)] sm:p-9">
          <LeadForm t={t} variant={variant} privacyHref={href(locale, "privacy")} page={page} />
        </div>
      </div>
    </section>
  );
}
