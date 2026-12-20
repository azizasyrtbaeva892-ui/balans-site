/**
 * Единый конфиг компании BALANS.
 * NAP (название, адрес, телефон) должны совпадать с Google Business Profile.
 * Пустая строка = данных нет, соответствующий элемент на сайте не выводится.
 */
export const site = {
  brand: "BALANS",
  /** TODO: настоящий домен, без слэша в конце */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://balans312.kg").replace(/\/$/, ""),
  phone: "+996 506 290 929",
  phoneRaw: "+996506290929",
  whatsapp: "996506290929",
  email: "", // TODO: добавить позже
  instagram: "https://www.instagram.com/balans.312/",
  instagramHandle: "@balans.312",
  address: {
    ru: "г. Бишкек, ул. Суванбердиева, 70",
    ky: "Бишкек ш., Суванбердиев көч., 70",
    street: "ул. Суванбердиева, 70",
    city: "Бишкек",
    country: "KG",
  },
  /** TODO: уточнить дни недели */
  hours: "09:00–20:00",
  copyrightYear: 2026,
  mapsQuery: "Бишкек, улица Суванбердиева 70",
  chiefAccountant: {
    ru: "Исакова Нурзат",
    ky: "Исакова Нурзат",
    years: 16,
    photo: "/img/isakova-nurzat-glavnyy-buhgalter.webp",
    photoWidth: 967,
    photoHeight: 1626,
  },
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
} as const;

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
}
