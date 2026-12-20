import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Знак BALANS + надпись. */
export function Logo({ href, alt, light = false }: { href: string; alt: string; light?: boolean }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5" aria-label={alt}>
      <span className={light ? "grid place-items-center rounded-full bg-white p-1" : ""}>
        <Image src="/img/logo-mark.png" alt="" width={40} height={40} className={light ? "h-8 w-8 sm:h-9 sm:w-9" : "h-9 w-9 sm:h-10 sm:w-10"} priority />
      </span>
      <span
        className={`font-display text-[1.25rem] font-semibold tracking-[0.28em] ${light ? "text-white" : "text-navy"}`}
      >
        BALANS
      </span>
    </Link>
  );
}

/** Геометрический мотив из знака: круг, разделённый вертикальным просветом. */
export function SplitCircle({ className = "", variant = "brand" }: { className?: string; variant?: "brand" | "line" | "light" }) {
  if (variant === "line") {
    return (
      <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none">
        <path d="M94 10a90 90 0 0 0 0 180" stroke="currentColor" strokeWidth="1.2" />
        <path d="M106 10a90 90 0 0 1 0 180" stroke="var(--color-red)" strokeWidth="1.2" />
      </svg>
    );
  }
  const left = variant === "light" ? "rgb(255 255 255 / 0.06)" : "var(--color-navy)";
  const right = variant === "light" ? "rgb(196 30 42 / 0.35)" : "var(--color-red)";
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d="M94 10a90 90 0 0 0 0 180z" fill={left} />
      <path d="M106 10a90 90 0 0 1 0 180z" fill={right} />
    </svg>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
  light = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  center?: boolean;
  light?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${light ? "!text-white/70" : ""}`}>{eyebrow}</p>}
      <Tag className={`h2 ${light ? "!text-white" : ""}`}>{title}</Tag>
      {lead && <p className={`mt-5 lead ${light ? "!text-white/75" : ""}`}>{lead}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumbs" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {it.href ? (
              <Link href={it.href} className="hover:text-navy">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-navy">
                {it.label}
              </span>
            )}
            {i < items.length - 1 && <span aria-hidden="true" className="text-red/60">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Шапка внутренних страниц. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div className="container-x relative pb-14 pt-8 sm:pb-20 sm:pt-10 lg:pb-24">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-3xl sm:mt-14">
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1 className="text-[2.125rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.5rem]">{title}</h1>
          {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <SectionHead title={title} />
      <div className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.q} className="group py-1">
            <summary className="flex items-start justify-between gap-6 py-5 text-left font-display text-lg font-semibold text-navy">
              <span>{f.q}</span>
              <span className="faq-icon mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-red transition-transform duration-300">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
            </summary>
            <p className="pb-6 pr-12 text-graphite">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function FaqHome({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHead title={title} />
        {/* Медленно вращающийся фирменный круг — только украшение */}
        <div className="relative mt-12 hidden aspect-square w-56 lg:block" aria-hidden="true">
          <SplitCircle variant="line" className="faq-orbit absolute inset-0 h-full w-full text-navy" />
          <SplitCircle className="faq-orbit-rev absolute inset-[22%] h-[56%] w-[56%] opacity-90" />
          <span className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-white shadow-card" />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((f, i) => (
          <details
            key={f.q}
            className="faq-item reveal group relative overflow-hidden rounded-card border border-line bg-white shadow-card transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-lift open:border-navy/30 open:shadow-lift"
          >
            <span className="faq-bar absolute inset-y-0 left-0 w-1 bg-red" aria-hidden="true" />
            <summary className="flex items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-7">
              <span className="num w-7 shrink-0 text-sm">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-display text-lg font-semibold text-navy">{f.q}</span>
              <span className="faq-icon grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-red">
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
            </summary>
            <p className="faq-answer pb-6 pl-[4.25rem] pr-6 text-graphite sm:pl-[5.25rem] sm:pr-20">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.12" />
      <path d="M6 10.5l2.5 2.5L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.96 9.96 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.2-1.16l-.3-.18-3.06.9.92-2.98-.2-.31a8.2 8.2 0 1 1 6.84 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.96-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.83-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.76 2.76 0 0 0-.86 2.05 4.8 4.8 0 0 0 1 2.55c.13.16 1.75 2.67 4.24 3.75 1.58.68 2.2.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
