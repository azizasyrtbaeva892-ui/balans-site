import Link from "next/link";
import { ArrowRight, Check as CheckIcon, Minus } from "lucide-react";
import { waLink } from "@/config/site";
import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { Check, Faq, PageHero, SectionHead, SplitCircle, WhatsAppIcon } from "../ui";
import { LeadSection } from "../LeadSection";

export function OutsourcingPage({ locale, d }: { locale: Locale; d: Dict }) {
  const c = d.outsourcing;
  const t = d.common;
  return (
    <>
      <PageHero
        crumbs={[{ label: t.breadcrumbsHome, href: href(locale, "home") }, { label: c.crumb }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.h1}
        lead={c.hero.lead}
      >
        <Link href="#zayavka" data-track="cta_click" className="btn-primary">{t.cta.offer}</Link>
        <a href={waLink(t.whatsappText)} target="_blank" rel="noopener" data-track="click_whatsapp" className="btn-outline">
          <WhatsAppIcon />
          {t.cta.whatsapp}
        </a>
      </PageHero>

      {/* WHAT + WHO */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead title={c.what.h2} />
            <div className="mt-6 space-y-5 text-lg">
              {c.what.p.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div>
            <h2 className="h2">{c.who.h2}</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {c.who.items.map((w) => (
                <li key={w.t} className="flex gap-4 py-5">
                  <Check className="mt-0.5 text-red" />
                  <p><strong className="font-semibold text-navy">{w.t}</strong> {w.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TASKS */}
      <section className="section bg-paper">
        <div className="container-x">
          <SectionHead title={c.tasks.h2} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.tasks.items.map((x, i) => (
              <div key={x.t} className="reveal card p-7">
                <span className="num text-sm">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold">{x.t}</h3>
                <p className="mt-3 text-graphite">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.compare.h2} />
          {/* desktop table */}
          <div className="mt-12 hidden overflow-hidden rounded-[var(--radius-card)] border border-line md:block">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-paper">
                  <th scope="col" className="w-[22%] p-5 text-sm font-semibold uppercase tracking-[0.1em] text-muted">{c.compare.cols[0]}</th>
                  <th scope="col" className="p-5 font-display text-lg font-semibold text-navy">{c.compare.cols[1]}</th>
                  <th scope="col" className="bg-navy p-5 font-display text-lg font-semibold text-white">{c.compare.cols[2]}</th>
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map(([k, a, b]) => (
                  <tr key={k} className="border-t border-line">
                    <th scope="row" className="p-5 font-semibold text-navy">{k}</th>
                    <td className="p-5 text-graphite">
                      <span className="flex gap-3"><Minus className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />{a}</span>
                    </td>
                    <td className="bg-navy-50 p-5 font-medium text-navy">
                      <span className="flex gap-3"><CheckIcon className="mt-1 h-4 w-4 shrink-0 text-red" aria-hidden="true" />{b}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* mobile cards */}
          <div className="mt-10 space-y-4 md:hidden">
            {c.compare.rows.map(([k, a, b]) => (
              <div key={k} className="card overflow-hidden">
                <p className="border-b border-line px-5 py-3 font-semibold text-navy">{k}</p>
                <div className="px-5 py-4 text-graphite">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">{c.compare.cols[1]}</p>
                  <p className="mt-1">{a}</p>
                </div>
                <div className="bg-navy-50 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-red">{c.compare.cols[2]}</p>
                  <p className="mt-1 font-medium text-navy">{b}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-graphite">
            {c.compare.note}{" "}
            <Link href={href(locale, "services", "glavbuh")} className="link-arrow">{c.compare.noteLink}</Link>
          </p>
        </div>
      </section>

      {/* MONTHLY + PROCESS */}
      <section className="section bg-navy-950 text-white">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2 !text-white">{c.monthly.h2}</h2>
            <ul className="mt-8 space-y-3">
              {c.monthly.items.map((m) => (
                <li key={m} className="flex gap-3 text-white/85">
                  <Check className="mt-0.5 text-red" />
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/55">{c.monthly.note}</p>
          </div>
          <div>
            <h2 className="h2 !text-white">{c.process.h2}</h2>
            <div className="mt-8 grid gap-4">
              {c.process.items.map((p) => (
                <div key={p.t} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="text-lg font-semibold !text-white">{p.t}</h3>
                  <p className="mt-2 text-white/70">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FORMATS */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.formats.h2} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.formats.items.map((f, i) => (
              <div key={f.t} className="reveal card flex flex-col p-7">
                <SplitCircle className="h-9 w-9" />
                <h3 className="mt-6 text-xl font-semibold">{f.t}</h3>
                <p className="mt-3 text-graphite">{f.d}</p>
                {i === 2 && (
                  <Link href={href(locale, "services", "glavbuh")} className="link-arrow mt-auto pt-6 text-sm">
                    {t.cta.more}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                {i === 3 && (
                  <Link href={href(locale, "services", "razovye")} className="link-arrow mt-auto pt-6 text-sm">
                    {t.cta.more}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE FACTORS */}
      <section className="section bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHead title={c.price.h2} lead={c.price.lead} />
            <p className="mt-6 text-graphite">{c.price.after}</p>
            <Link href="#zayavka" data-track="cta_click" className="btn-primary mt-8">{c.price.cta}</Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.price.items.map((p, i) => (
              <li key={p} className="card flex min-h-[110px] flex-col justify-between p-5">
                <span className="num text-sm">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-3 font-medium text-navy first-letter:uppercase">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRANSFER */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.transfer.h2} />
          <ol className="mt-12 grid gap-5 md:grid-cols-5">
            {c.transfer.items.map((s, i) => (
              <li key={s.t} className="reveal relative rounded-[var(--radius-card)] border-t-4 border-navy bg-paper p-6 first:border-red">
                <span className="num text-3xl">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-[0.95rem] text-graphite">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl rounded-2xl border-l-4 border-red bg-red-50 p-5 text-navy">{c.transfer.note}</p>
        </div>
      </section>

      {/* QUALITY + RESPONSIBILITY */}
      <section className="section bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">{c.quality.h2}</h2>
            <ul className="mt-8 space-y-4">
              {c.quality.items.map((q) => (
                <li key={q} className="flex gap-3">
                  <Check className="mt-0.5 text-red" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2">{c.responsibility.h2}</h2>
            <div className="mt-8 grid gap-4">
              {[c.responsibility.us, c.responsibility.client].map((r, i) => (
                <div key={r.t} className={`rounded-2xl p-6 ${i === 0 ? "bg-navy text-white" : "card"}`}>
                  <h3 className={`text-lg font-semibold ${i === 0 ? "!text-white" : ""}`}>{r.t}</h3>
                  <p className={`mt-2 ${i === 0 ? "text-white/80" : "text-graphite"}`}>{r.d}</p>
                </div>
              ))}
              <p className="text-sm text-muted">{c.responsibility.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x">
          <Faq title={c.faq.h2} items={c.faq.items} />
        </div>
      </section>

      <LeadSection locale={locale} t={t} variant="offer" title={c.final.h2} page="outsourcing" />
    </>
  );
}
