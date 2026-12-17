import en from "./en";
import ar from "./ar";
import { locales, type Dictionary, type Locale } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Path prefix for internal links: English is served unprefixed. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

export { locales };
export type { Locale, Dictionary };
