import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Calculator,
  CalendarClock,
  FileCheck2,
  FileText,
  Landmark,
  MessagesSquare,
  Users,
} from "lucide-react";
import { site, waLink } from "@/config/site";
import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { Check, FaqHome, SectionHead, SplitCircle, WhatsAppIcon } from "../ui";
import { LeadSection } from "../LeadSection";

const monthlyIcons = [FileText, BookOpenCheck, Calculator, FileCheck2, Users, CalendarClock, Landmark, MessagesSquare];

export function HomePage({ locale, d }: { locale: Locale; d: Dict }) {
  const c = d.home;
  const t = d.common;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] bg-paper lg:block" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">{c.hero.eyebrow}</p>
            <h1 className="text-[2.125rem] font-semibold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">{c.hero.h1}</h1>
            <p className="lead mt-6 max-w-2xl">{c.hero.lead}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-1">
              {c.hero.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 font-medium text-navy">
                  <Check className="text-red" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="#zayavka" data-track="cta_click" className="btn-primary">
                {t.cta.consult}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={waLink(t.whatsappText)} target="_blank" rel="noopener" data-track="click_whatsapp" className="btn-outline">
                <WhatsAppIcon />
                {t.cta.whatsapp}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none lg:pl-6">
            <SplitCircle className="absolute -left-8 top-6 h-[88%] w-auto opacity-[0.07] sm:-left-12" />
            <div className="relative">
              <div className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-[1.75rem] border-r-2 border-t-2 border-red sm:-right-5 sm:-top-5" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper shadow-[var(--shadow-lift)]">
                <Image
                  src={site.chiefAccountant.photo}
                  alt={t.photoAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover object-[50%_12%]"
                />
              </div>
              <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-line bg-white/95 p-4 shadow-[var(--shadow-lift)] backdrop-blur sm:-left-8 sm:right-auto sm:max-w-[300px] sm:p-5">
                <p className="font-display text-lg font-semibold text-navy">{c.expert.name}</p>
                <p className="text-sm text-muted">{t.photoCaption.role}</p>
                <p className="mt-3 flex items-baseline gap-2 border-t border-line pt-3">
                  <span className="num text-3xl">16</span>
                  <span className="text-sm font-medium text-navy">{t.photoCaption.exp.replace(/^16\s*/, "")}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAINS */}
      <section className="section bg-paper">
        <div className="container-x">
          <SectionHead title={c.pains.h2} lead={c.pains.lead} />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {c.pains.items.map((p, i) => (
              <li key={p.t} className="reveal bg-white p-7 sm:p-8">
                <span className="num text-sm">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold">{p.t}</h3>
                <p className="mt-3 text-graphite">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead title={c.solution.h2} lead={c.solution.lead} />
            <Link href={href(locale, "outsourcing")} className="link-arrow mt-8">
              {c.solution.link}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-4">
            {c.solution.rows.map(([before, after]) => (
              <div key={before} className="reveal card grid overflow-hidden sm:grid-cols-2">
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{c.solution.beforeLabel}</p>
                  <p className="mt-2 text-graphite line-through decoration-red/40">{before}</p>
                </div>
                <div className="border-t border-line bg-navy-50 p-6 sm:border-l sm:border-t-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red">{c.solution.afterLabel}</p>
                  <p className="mt-2 font-medium text-navy">{after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-paper">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHead title={c.services.h2} />
            <Link href={href(locale, "services")} className="link-arrow shrink-0">
              {c.services.all}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {c.services.items.map((s, i) => {
              const featured = i === 1;
              return (
                <Link
                  key={s.t}
                  href={"page" in s && s.page === "fintech" ? href(locale, "fintech") : href(locale, "services", "hash" in s ? s.hash : undefined)}
                  className={`reveal group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] p-8 transition-shadow hover:shadow-[var(--shadow-lift)] ${
                    featured ? "bg-navy text-white" : "card"
                  }`}
                >
                  {featured && <SplitCircle variant="light" className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64" />}
                  <span className={`num text-sm ${featured ? "!text-white/60" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={`mt-6 text-2xl font-semibold ${featured ? "!text-white" : ""}`}>{s.t}</h3>
                  <p className={`mt-4 flex-1 ${featured ? "text-white/75" : "text-graphite"}`}>{s.d}</p>
                  <span className={`mt-8 inline-flex items-center gap-2 font-semibold ${featured ? "text-white" : "text-navy"}`}>
                    {t.cta.more}
                    <ArrowUpRight className="h-4 w-4 text-red transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MONTHLY */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.monthly.h2} />
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {c.monthly.items.map((m, i) => {
              const Icon = monthlyIcons[i];
              return (
                <li key={m.t} className="reveal border-t-2 border-navy pt-6">
                  <Icon className="h-6 w-6 text-red" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold">{m.t}</h3>
                  <p className="mt-2 text-[0.975rem] text-graphite">{m.d}</p>
                </li>
              );
            })}
          </ul>
          <Link href="#zayavka" data-track="cta_click" className="btn-navy mt-12">
            {t.cta.discuss}
          </Link>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="section bg-navy-50">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <SectionHead title={c.audience.h2} lead={c.audience.text} />
            <Link href={href(locale, "solutions")} className="link-arrow mt-8">
              {c.audience.link}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="flex flex-wrap gap-3">
            {c.audience.items.map((a) => (
              <li key={a.t}>
                <Link
                  href={"page" in a && a.page === "fintech" ? href(locale, "fintech") : href(locale, "solutions", "hash" in a ? a.hash : undefined)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/15 bg-white px-5 font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden="true" />
                  {a.t}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.why.h2} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.why.items.map((w, i) => (
              <li key={w.t} className="reveal card p-7 sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy font-display font-semibold text-white">{i + 1}</span>
                  <h3 className="text-xl font-semibold">{w.t}</h3>
                </div>
                <p className="mt-4 text-graphite">{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EXPERT */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <SplitCircle variant="light" className="pointer-events-none absolute -right-48 -top-32 h-[640px] w-[640px]" />
        <div className="container-x relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:py-0">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-[1.5rem] lg:my-20">
            <Image src={site.chiefAccountant.photo} alt={t.photoAlt} fill sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover object-[50%_12%]" />
          </div>
          <div>
            <p className="eyebrow mb-5 !text-white/60">{c.expert.h2}</p>
            <blockquote className="font-display text-2xl font-medium leading-snug text-white sm:text-[2rem] sm:leading-[1.3]">
              <span className="text-red">“</span>
              {c.expert.quote}
            </blockquote>
            <div className="mt-8 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-xl font-semibold text-white">{c.expert.name}</p>
                <p className="text-white/60">{c.expert.role}</p>
              </div>
              <a href={waLink(t.whatsappText)} target="_blank" rel="noopener" data-track="click_whatsapp" className="btn-ghost-light">
                <WhatsAppIcon />
                {c.expert.cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.steps.h2} />
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-5 lg:gap-6">
            <span className="absolute left-[22px] top-2 hidden h-[calc(100%-1rem)] w-px bg-line max-lg:block" aria-hidden="true" />
            <span className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-red via-navy/30 to-navy/10 lg:block" aria-hidden="true" />
            {c.steps.items.map((s, i) => (
              <li key={s.t} className="relative flex gap-5 lg:block">
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-red bg-white font-display font-semibold text-navy">
                  {i + 1}
                </span>
                <div className="lg:mt-6">
                  <h3 className="text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-[0.975rem] text-graphite">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-paper">
        <div className="container-x">
          <FaqHome title={c.faq.h2} items={c.faq.items} />
        </div>
      </section>

      <LeadSection locale={locale} t={t} title={c.final.h2} text={c.final.text} page="home" />
    </>
  );
}
