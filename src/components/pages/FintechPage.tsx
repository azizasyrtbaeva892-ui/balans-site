import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { Check, PageHero, SectionHead, SplitCircle } from "../ui";
import { LeadSection } from "../LeadSection";

export function FintechPage({ locale, d }: { locale: Locale; d: Dict }) {
  const c = d.fintech;
  const t = d.common;
  return (
    <>
      <PageHero
        crumbs={[{ label: t.breadcrumbsHome, href: href(locale, "home") }, { label: c.crumb }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.h1}
        lead={c.hero.lead}
      >
        <Link href="#zayavka" data-track="cta_click" className="btn-primary">
          {t.cta.consult}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* AUDIENCE */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.audience.h2} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.audience.items.map((a, i) => (
              <li key={a} className="reveal card p-7">
                <span className="num text-sm">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold">{a}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-paper">
        <div className="container-x">
          <SectionHead title={c.services.h2} />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {c.services.items.map((s, i) => {
              const featured = i === 1;
              return (
                <article
                  key={s.t}
                  className={`reveal relative flex flex-col overflow-hidden rounded-[var(--radius-card)] p-8 ${featured ? "bg-navy text-white" : "card"}`}
                >
                  {featured && <SplitCircle variant="light" className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64" />}
                  <span className={`num text-sm ${featured ? "!text-white/60" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={`mt-6 text-2xl font-semibold ${featured ? "!text-white" : ""}`}>{s.t}</h3>
                  <ul className={`relative mt-6 divide-y border-y ${featured ? "divide-white/10 border-white/10" : "divide-line border-line"}`}>
                    {s.list.map((x) => (
                      <li key={x} className="flex gap-3 py-3">
                        <Check className={`mt-0.5 ${featured ? "text-red-300" : "text-red"}`} />
                        <span className={featured ? "text-white/85" : ""}>{x}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <LeadSection locale={locale} t={t} title={c.final.h2} text={c.final.text} page="fintech" />
    </>
  );
}
