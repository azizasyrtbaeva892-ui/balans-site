"use client";

import Script from "next/script";
import { useEffect } from "react";
import { site } from "@/config/site";
import { track } from "@/lib/track";

/**
 * GTM и/или GA4. Скрипты подключаются только если ID заданы в переменных окружения
 * (NEXT_PUBLIC_GTM_ID, NEXT_PUBLIC_GA4_ID). Без ID на сайт ничего не загружается.
 *
 * События (в dataLayer и, если подключён GA4 напрямую, в gtag):
 *  - click_phone     клик по телефону
 *  - click_whatsapp  клик по WhatsApp
 *  - cta_click       клик по кнопке «Получить консультацию»
 *  - generate_lead   успешная отправка формы (из LeadForm)
 * Любой элемент с атрибутом data-track="имя_события" отправляет событие при клике.
 */
export function Analytics() {
  const { gtmId, ga4Id } = site.analytics;

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track!, {
        link_url: el.getAttribute("href") ?? undefined,
        link_text: el.textContent?.trim().slice(0, 80) || el.getAttribute("aria-label") || undefined,
        page_path: location.pathname,
      });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (gtmId) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
      </Script>
    );
  }
  if (ga4Id) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga4Id}');`}
        </Script>
      </>
    );
  }
  return null;
}
