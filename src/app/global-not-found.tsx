import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["600"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  title: "404 · BALANS",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="ru" className={`${inter.variable} ${interTight.variable}`}>
      <body className="grid min-h-dvh place-items-center bg-paper px-6">
        <main className="max-w-xl text-center">
          <a href="/ru/" className="inline-flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-mark.png" alt="" width={40} height={40} />
            <span className="font-display text-xl font-semibold tracking-[0.28em] text-navy">BALANS</span>
          </a>
          <p className="eyebrow mt-10 justify-center">404</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-navy sm:text-4xl">Страница не найдена</h1>
          <p className="mt-2 text-lg text-graphite" lang="ky">Бет табылган жок</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/ru/" className="btn-primary">На главную</a>
            <a href="/ky/" className="btn-outline" lang="ky">Башкы бетке</a>
          </div>
        </main>
      </body>
    </html>
  );
}
