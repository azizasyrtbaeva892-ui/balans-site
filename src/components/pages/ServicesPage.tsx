import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { Check, PageHero } from "../ui";
import { LeadSection } from "../LeadSection";

export function ServicesPage({ locale, d }: { locale: Locale; d: Dict }) {
  const c = d.services;
  const t = d.common;
  return (
    <>
      <PageHero
        crumbs={[{ label: t.breadcrumbsHome, href: href(locale, "home") }, { label: c.crumb }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.h1}
        lead={c.hero.lead}
      />

      {/* Format switcher */}
      <nav aria-label={c.crumb} className="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-[76px]">
        <div className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {c.blocks.map((b, i) => (
            <a key={b.id} href={`#${b.id}`} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
              <span className="text-red">{String(i + 1).padStart(2, "0")}</span>
              {b.short}
            </a>
          ))}
          <Link href={href(locale, "fintech")} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
            <span className="text-red">{String(c.blocks.length + 1).padStart(2, "0")}</span>
            {t.nav.fintech}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </nav>

      {c.blocks.map((b, i) => {
        const dark = i === 1;
        return (
          <section key={b.id} id={b.id} className={`section scroll-mt-32 ${dark ? "bg-navy-950 text-white" : i === 2 ? "bg-paper" : ""}`}>
            <div className="container-x">
              <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <div>
                  <span className={`num text-sm ${dark ? "!text-red-300" : ""}`}>{String(i + 1).padStart(2, "0")} / 03</span>
                  <h2 className={`h2 mt-4 ${dark ? "!text-white" : ""}`}>{b.h2}</h2>
                  <dl className="mt-8 space-y-6">
                    <div className={`rounded-2xl p-6 ${dark ? "bg-white/[0.05]" : "card"}`}>
                      <dt className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-red-300" : "text-red"}`}>{c.labels.task}</dt>
                      <dd className={`mt-2 ${dark ? "text-white/80" : ""}`}>{b.task}</dd>
                    </div>
                    <div className={`rounded-2xl p-6 ${dark ? "bg-white text-navy" : "bg-navy text-white"}`}>
                      <dt className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-red" : "text-white/60"}`}>{c.labels.solution}</dt>
                      <dd className="mt-2 font-medium">{b.solution}</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h3 className={`text-xl font-semibold ${dark ? "!text-white" : ""}`}>{b.includesTitle}</h3>
                  <ul className={`mt-5 divide-y border-y ${dark ? "divide-white/10 border-white/10" : "divide-line border-line"}`}>
                    {b.includes.map((x) => (
                      <li key={x.t} className="flex gap-3 py-3.5">
                        <Check className="mt-0.5 text-red" />
                        <span className={dark ? "text-white/85" : ""}>
                          <strong className={`font-semibold ${dark ? "text-white" : "text-navy"}`}>{x.t}</strong>
                          {x.d && <>: {x.d}</>}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className={`text-sm font-semibold uppercase tracking-[0.14em] ${dark ? "!text-white/60" : "!text-muted"}`}>{c.labels.forWhom}</h3>
                      <p className={`mt-2 text-[0.975rem] ${dark ? "text-white/80" : ""}`}>{b.forWhom}</p>
                    </div>
                    <div>
                      <h3 className={`text-sm font-semibold uppercase tracking-[0.14em] ${dark ? "!text-white/60" : "!text-muted"}`}>{c.labels.benefits}</h3>
                      <ul className="mt-2 space-y-1.5 text-[0.975rem]">
                        {b.benefits.map((x) => (
                          <li key={x} className={`flex gap-2 ${dark ? "text-white/80" : ""}`}>
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    <Link href="#zayavka" data-track="cta_click" className="btn-primary">{b.cta}</Link>
                    {"moreLink" in b && b.moreLink && (
                      <Link href={href(locale, "outsourcing")} className={`link-arrow ${dark ? "!text-white" : ""}`}>
                        {b.moreLink}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <LeadSection locale={locale} t={t} variant="offer" title={c.choose.h2} text={c.choose.text} page="services" />
    </>
  );
}
