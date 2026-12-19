import { Inter, Inter_Tight } from "next/font/google";
import { lang } from "next/root-params";
import { availableLocales } from "@/content";
import { hreflang, isLocale } from "@/lib/routes";
import { site } from "@/config/site";
import { Analytics } from "@/components/Analytics";
import { ScrollManager } from "@/components/ScrollManager";
import "../globals.css";

// cyrillic-ext нужен для кыргызских букв ң, ө, ү
const inter = Inter({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});


export function generateStaticParams() {
  return availableLocales().map((l) => ({ lang: l }));
}

export const metadata = {
  metadataBase: new URL(site.url),
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const l = await lang();
  const htmlLang = isLocale(l) ? hreflang[l].split("-")[0] : "ru";
  return (
    <html lang={htmlLang} className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-dvh">
        {children}
        <ScrollManager />
        <Analytics />
      </body>
    </html>
  );
}
