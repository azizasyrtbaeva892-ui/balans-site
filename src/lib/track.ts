import { site } from "@/config/site";

/** Отправить событие в dataLayer (GTM) и, при прямом GA4 без GTM, в gtag. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
  if (!site.analytics.gtmId && w.gtag) w.gtag("event", event, params);
}
