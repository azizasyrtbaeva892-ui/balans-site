"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/** Карта Google грузится только по нажатию: не тормозит страницу и не ставит cookies заранее. */
export function MapEmbed({ query, title, label, note }: { query: string; title: string; label: string; note: string }) {
  const [on, setOn] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-line bg-navy-50 sm:aspect-[16/10]">
      {on ? (
        <iframe src={src} title={title} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-navy">
          <svg className="absolute inset-0 h-full w-full text-navy/10" aria-hidden="true">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0v40" fill="none" stroke="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <path d="M-20 220 C 120 160, 220 300, 420 200 S 700 120, 900 260" stroke="currentColor" strokeWidth="18" fill="none" />
            <path d="M260 -20 L 330 600" stroke="currentColor" strokeWidth="12" fill="none" />
          </svg>
          <span className="relative grid h-14 w-14 place-items-center rounded-full bg-red text-white shadow-[var(--shadow-lift)] transition-transform group-hover:-translate-y-1">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="relative rounded-full bg-white px-4 py-2 font-semibold shadow-[var(--shadow-card)]">{label}</span>
          <span className="relative text-sm text-muted">{note}</span>
        </button>
      )}
    </div>
  );
}
