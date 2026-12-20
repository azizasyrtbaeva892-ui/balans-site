import type { Locale } from "@/lib/routes";
import * as ruC from "./ru/common";
import * as ruH from "./ru/home";
import * as ruO from "./ru/outsourcing";
import * as ruS from "./ru/services";
import * as ruSo from "./ru/solutions";
import * as ruF from "./ru/fintech";
import * as ruA from "./ru/about";
import * as ruP from "./ru/privacy";
import * as kyC from "./ky/common";
import * as kyH from "./ky/home";
import * as kyO from "./ky/outsourcing";
import * as kyS from "./ky/services";
import * as kySo from "./ky/solutions";
import * as kyF from "./ky/fintech";
import * as kyA from "./ky/about";
import * as kyP from "./ky/privacy";

export type Dict = {
  common: ruC.Common;
  home: ruH.HomeContent;
  outsourcing: ruO.OutsourcingContent;
  services: ruS.ServicesContent;
  solutions: ruSo.SolutionsContent;
  fintech: ruF.FintechContent;
  about: ruA.AboutContent;
  privacy: ruP.PrivacyContent;
};

const ru: Dict = {
  common: ruC.common, home: ruH.home, outsourcing: ruO.outsourcing, services: ruS.services,
  solutions: ruSo.solutions, fintech: ruF.fintech, about: ruA.about, privacy: ruP.privacy,
};
const ky: Dict = {
  common: kyC.common, home: kyH.home, outsourcing: kyO.outsourcing, services: kyS.services,
  solutions: kySo.solutions, fintech: kyF.fintech, about: kyA.about, privacy: kyP.privacy,
};

const dictionaries: Record<Locale, Dict> = { ru, ky };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

export function availableLocales(): Locale[] {
  return Object.keys(dictionaries) as Locale[];
}
