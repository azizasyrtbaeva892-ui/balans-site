import { href, type Locale } from "@/lib/routes";
import type { Dict } from "@/content";
import { PageHero } from "../ui";

export function PrivacyPage({ locale, d }: { locale: Locale; d: Dict }) {
  const c = d.privacy;
  return (
    <>
      <PageHero crumbs={[{ label: d.common.breadcrumbsHome, href: href(locale, "home") }, { label: c.crumb }]} title={c.h1} lead={c.updated} />
      <section className="section">
        <div className="container-x max-w-3xl space-y-10">
          {c.sections.map((s) => (
            <div key={s.h2}>
              <h2 className="text-2xl font-semibold">{s.h2}</h2>
              <div className="mt-3 space-y-3">
                {s.p.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
