import { Phone } from "lucide-react";
import { site, waLink } from "@/config/site";
import type { Dict } from "@/content";
import { WhatsAppIcon } from "./ui";

/** Десктоп: плавающая кнопка WhatsApp. Мобильный: нижняя панель «Позвонить / WhatsApp». */
export function FloatingContact({ t }: { t: Dict["common"] }) {
  const wa = waLink(t.whatsappText);
  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener"
        data-track="click_whatsapp"
        aria-label={t.whatsappFab}
        title={t.cta.whatsapp}
        className="group fixed bottom-6 right-6 z-40 hidden h-16 w-16 place-items-center rounded-full bg-navy text-white shadow-[var(--shadow-lift)] ring-4 ring-white transition-transform hover:-translate-y-0.5 hover:bg-navy-700 lg:grid"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-sm font-medium opacity-0 transition-opacity group-hover:opacity-100">
          {t.cta.whatsapp}
        </span>
        <span className="absolute right-1 top-1 h-3 w-3 rounded-full border-2 border-white bg-red" aria-hidden="true" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <a href={`tel:${site.phoneRaw}`} data-track="click_phone" className="btn-outline !min-h-12 w-full">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {t.cta.call}
        </a>
        <a href={wa} target="_blank" rel="noopener" data-track="click_whatsapp" className="btn-navy !min-h-12 w-full">
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </>
  );
}
