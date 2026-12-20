import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href, type Locale, type PageKey } from "@/lib/routes";
import type { Dict } from "@/content";
import { PageHero } from "../ui";
import { LeadSection } from "../LeadSection";

export function SolutionsPage({ locale, d }: { locale: Locale; d: Dict }) {
  const c = d.solutions;
  const t = d.common;
  const rows = [
    { k: "features", label: c.labels.features },
    { k: "problems", label: c.labels.problems },
    { k: "needs", label: c.labels.needs },
    { k: "help", label: c.labels.help },
  ] as const;
  return (
    <>
      <PageHero
        crumbs={[{ label: t.breadcrumbsHome, href: href(locale, "home") }, { label: c.crumb }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.h1}
        lead={c.hero.lead}
      >
        <div className="flex flex-wrap gap-2">
          {c.items.map((it) => (
            <a key={it.id} href={`#${it.id}`} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
              {it.chip}
            </a>
          ))}
          <Link href={href(locale, "fintech")} className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
            {t.nav.fintech}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      <div className="container-x py-12 sm:py-16">
        <div className="space-y-6 sm:space-y-8">
          {c.items.map((it, i) => (
            <article key={it.id} id={it.id} className="reveal scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-[var(--shadow-card)]">
              <div className="grid lg:grid-cols-[0.42fr_1fr]">
                <header className="relative flex flex-col justify-between gap-8 bg-navy p-7 text-white sm:p-10">
                  <div>
                    <span className="num text-sm !text-white/50">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="mt-4 text-[1.75rem] font-semibold leading-tight !text-white sm:text-[2rem]">{it.h2}</h2>
                  </div>
                  <div className="rounded-2xl bg-white/[0.07] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-300">{c.labels.gain}</p>
                    <p className="mt-2 font-medium text-white">{it.gain}</p>
                  </div>
                </header>
                <div className="p-7 sm:p-10">
                  <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
                    {rows.map((r) => (
                      <div key={r.k}>
                        <h3 className="flex items-center gap-2 text-[1.05rem] font-semibold">
                          <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden="true" />
                          {r.label}
                        </h3>
                        <p className="mt-2 text-[0.975rem] text-graphite">{it[r.k]}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
                    {it.links.map((l) => (
                      <Link key={l.label} href={href(locale, l.page as PageKey, "hash" in l ? l.hash : undefined)} className="link-arrow text-[0.95rem]">
                        {l.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <LeadSection locale={locale} t={t} title={c.final.h2} text={c.final.text} page="solutions" />
    </>
  );
}
