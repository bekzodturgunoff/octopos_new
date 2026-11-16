/**
 * The small part of i18n every page needs in the browser: which language the page is in and how to
 * build its URLs. The dictionary itself (i18n.ts, ~130 KB) is loaded only on pages that need it, by
 * loadStrings(), so Uzbek pages (the default) never download it.
 */
export const LANGS = [
  { code: "uz", native: "O'zbekcha" },
  { code: "en", native: "English" },
  { code: "ru", native: "Русский" },
  { code: "ko", native: "한국어" },
  { code: "tr", native: "Türkçe" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export type Dict = Partial<Record<Lang, string>>;

/** All route locales. `uz` is the default and lives at the site root. */
export const LOCALES = ["uz", "en", "ru", "ko", "tr"] as const;
/** Locales that get a URL prefix (`/en`, `/ru`, `/ko`, `/tr`). */
export const PREFIXED_LOCALES = ["en", "ru", "ko", "tr"] as const;

export function isLang(v: unknown): v is Lang {
  return (
    typeof v === "string" &&
    LANGS.some((l) => l.code === v)
  );
}


/** Current locale is decided by the URL path (`/en/...`), so each language
 *  is a real, crawlable URL. Uzbek is the default at the site root. */
export function getLang(): Lang {
  try {
    const seg = location.pathname.split("/")[1] ?? "";
    if ((PREFIXED_LOCALES as readonly string[]).includes(seg)) return seg as Lang;
  } catch (_) {}
  return "uz";
}


/** Build the URL for `lang` from any current path (strips an existing
 *  locale prefix first). Used by the language switcher for navigation. */
export function localizePath(lang: Lang, pathname?: string): string {
  let p = pathname ?? "/";
  if (typeof location !== "undefined" && pathname === undefined) {
    p = location.pathname;
  }
  const parts = p.split("/");
  if ((LOCALES as readonly string[]).includes(parts[1] ?? "")) parts.splice(1, 1);
  const rest = parts.join("/") || "/";
  if (lang === "uz") return rest.startsWith("/") ? rest : `/${rest}`;
  return `/${lang}${rest.startsWith("/") ? rest : `/${rest}`}`;
}


export function setLang(l: Lang): void {
  try {
    localStorage.setItem("lang", l);
  } catch (_) {}
}


type Strings = Record<string, Dict>;
let strings: Promise<Strings> | undefined;
/** The dictionary for a translated page; empty for Uzbek, whose text is the page's own. */
export function loadStrings(lang: Lang = getLang()): Promise<Strings> {
  if (lang === "uz") return Promise.resolve({});
  strings ??= import("./i18n").then((m) => m.STRINGS);
  return strings;
}
