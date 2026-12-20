import Image from "next/image";
import { Clock, FileSignature, Globe, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { mapsLink, site, waLink } from "@/config/site";
import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { Check, InstagramIcon as Instagram, PageHero, SectionHead, SplitCircle, WhatsAppIcon } from "../ui";
import { LeadSection } from "../LeadSection";
import { MapEmbed } from "../MapEmbed";

export function AboutPage({ locale, d }: { locale: Locale; d: Dict }) {
  const c = d.about;
  const t = d.common;
  const k = c.contacts;
  const contactRows = [
    { icon: MapPin, label: k.address, value: site.address[locale] },
    { icon: Phone, label: k.phone, value: site.phone, href: `tel:${site.phoneRaw}`, track: "click_phone" },
    { icon: WhatsAppIcon, label: k.whatsapp, value: site.phone, href: waLink(t.whatsappText), track: "click_whatsapp", external: true },
    ...(site.email ? [{ icon: Mail, label: k.email, value: site.email, href: `mailto:${site.email}` }] : []),
    { icon: Clock, label: k.hours, value: site.hours },
    { icon: Instagram, label: k.instagram, value: site.instagramHandle, href: site.instagram, external: true },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: t.breadcrumbsHome, href: href(locale, "home") }, { label: c.crumb }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.h1}
        lead={c.hero.lead}
      />

      {/* HISTORY + MISSION */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHead title={c.history.h2} />
            <p className="mt-6 text-lg">{c.history.p}</p>
          </div>
          <div className="rounded-[1.5rem] bg-paper p-8 sm:p-10">
            <h2 className="h2 !text-[1.75rem] sm:!text-[2rem]">{c.mission.h2}</h2>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-red">{c.mission.missionLabel}</p>
            <p className="mt-2 font-display text-xl font-medium leading-snug text-navy">{c.mission.mission}</p>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-red">{c.mission.approachLabel}</p>
            <ul className="mt-3 space-y-3">
              {c.mission.approach.map((a) => (
                <li key={a} className="flex gap-3">
                  <Check className="mt-0.5 text-navy" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold sm:text-3xl">{c.whyUs.h3}</h3>
            <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {c.whyUs.items.map((w) => {
                const Icon = "icon" in w ? (w.icon === "remote" ? Globe : FileSignature) : null;
                return (
                  <li key={w.t} className="reveal border-t-2 border-navy pt-6">
                    {Icon ? (
                      <Icon className="h-12 w-12 text-red sm:h-14 sm:w-14" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <span className="num text-5xl leading-none sm:text-6xl">{"n" in w ? w.n : null}</span>
                    )}
                    <p className="mt-4 font-display text-lg font-semibold leading-snug text-navy">{w.t}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* PERSON */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <SplitCircle variant="light" className="pointer-events-none absolute -left-40 bottom-[-200px] h-[560px] w-[560px]" />
        <div className="container-x relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-[1.5rem]">
            <Image src={site.chiefAccountant.photo} alt={c.person.alt} fill sizes="(min-width: 1024px) 32vw, 85vw" className="object-cover object-[50%_12%]" />
          </div>
          <div>
            <p className="eyebrow mb-4 !text-white/60">{c.person.h2}</p>
            <h2 className="text-4xl font-semibold !text-white sm:text-5xl">{c.person.name}</h2>
            <p className="mt-2 text-lg text-white/60">{c.person.role}</p>
            <p className="mt-8 font-display text-xl text-white">{c.person.exp}</p>
            <p className="mt-4 max-w-xl text-white/75">{c.person.text}</p>
            <div className="mt-10 border-t border-white/15 pt-8">
              <h3 className="text-lg font-semibold !text-white">{c.qualification.h2}</h3>
              <ul className="mt-4 space-y-3">
                {c.qualification.items.map((q) => (
                  <li key={q} className="flex gap-3 text-white/85">
                    <Check className="mt-0.5 text-red-300" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES + GUARANTEES */}
      <section className="section">
        <div className="container-x">
          <SectionHead title={c.principles.h2} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.principles.items.map((p, i) => (
              <li key={p.t} className="reveal card p-7">
                <span className="num text-sm">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 text-graphite">{p.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-6 rounded-[1.5rem] border-l-4 border-red bg-paper p-8 sm:p-10 lg:grid-cols-[0.6fr_1.4fr] lg:items-center">
            <h2 className="text-2xl font-semibold sm:text-3xl">{c.guarantees.h2}</h2>
            <p className="text-lg">{c.guarantees.p}</p>
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section id="kontakty" className="section scroll-mt-24 bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <SectionHead title={k.h2} />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {contactRows.map((r) => {
                const Icon = r.icon;
                return (
                  <li key={r.label} className="flex items-center gap-4 py-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-red shadow-[var(--shadow-card)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm text-muted">{r.label}</p>
                      {"href" in r && r.href ? (
                        <a
                          href={r.href}
                          data-track={"track" in r ? r.track : undefined}
                          {...("external" in r && r.external ? { target: "_blank", rel: "noopener" } : {})}
                          className="font-semibold text-navy hover:text-red"
                        >
                          {r.value}
                        </a>
                      ) : (
                        <p className="font-semibold text-navy">{r.value}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${site.phoneRaw}`} data-track="click_phone" className="btn-navy">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t.cta.call}
              </a>
              <a href={mapsLink()} target="_blank" rel="noopener" className="btn-outline">
                <Navigation className="h-4 w-4" aria-hidden="true" />
                {k.route}
              </a>
            </div>
          </div>
          <MapEmbed query={site.mapsQuery} title={k.mapTitle} label={k.mapLoad} note={k.mapNote} />
        </div>
      </section>

      <LeadSection locale={locale} t={t} title={c.form.h2} text={c.form.text} page="about" />
    </>
  );
}
