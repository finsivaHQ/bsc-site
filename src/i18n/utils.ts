import {
  defaultLang,
  hreflangMap,
  languages,
  normalizeLocale,
  pageBundles,
  showDefaultLang,
  ui,
  type BscPagesBundle,
  type UiLocale,
} from "./ui";

const NON_LOCALIZED_PREFIXES = ["/404", "/500", "/rss.xml"];

function normalizeTrailingPath(p: string): string {
  if (!p || p === "/") return "/";
  const clean = p.startsWith("/") ? p : `/${p}`;
  return clean.endsWith("/") ? clean : `${clean}/`;
}

/** Extracts active Astro i18n locale from a URL pathname. */
export function getLangFromUrl(url: URL): UiLocale {
  const [, segment] = url.pathname.split("/");
  if (!segment) return defaultLang;
  const candidate = normalizeLocale(segment);
  if (candidate !== defaultLang && segment.toLowerCase() === candidate) {
    return candidate;
  }
  return defaultLang;
}

/** Strips any leading locale prefix (e.g. /hi/, /zh-tw/) from a pathname. */
export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split("/");
  const maybeLocale = parts[1]?.toLowerCase();
  if (maybeLocale && maybeLocale !== defaultLang && maybeLocale in languages) {
    const rest = "/" + parts.slice(2).join("/");
    return normalizeTrailingPath(rest);
  }
  return normalizeTrailingPath(pathname);
}

/** Returns true if a path has localized static routes generated under /[lang]/. */
export function isLocalizedCorePath(pathname: string): boolean {
  const basePath = stripLocalePrefix(pathname);
  return !NON_LOCALIZED_PREFIXES.some((prefix) => basePath.startsWith(prefix));
}

/** Canonical Astro i18n translation helper with optional {var} interpolation. */
export function useTranslations(lang: UiLocale) {
  const dict = ui[lang] || ui[defaultLang];
  const fallback = ui[defaultLang];
  return function t(key: string, vars?: Record<string, string | number>): string {
    let text = dict[key] ?? fallback[key] ?? key;
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, (_, k) =>
        vars[k] !== undefined ? String(vars[k]) : `{${k}}`
      );
    }
    return text;
  };
}

/** Translates an internal URL path to the active or target locale prefix when localized routes exist. */
export function useTranslatedPath(lang: UiLocale) {
  return function translatePath(path: string, targetLang: string = lang): string {
    if (
      !path ||
      path.startsWith("http://") ||
      path.startsWith("https://") ||
      path.startsWith("mailto:") ||
      path.startsWith("#")
    ) {
      return path;
    }

    const hashIdx = path.indexOf("#");
    const hash = hashIdx >= 0 ? path.slice(hashIdx) : "";
    const withoutHash = hashIdx >= 0 ? path.slice(0, hashIdx) : path;

    const queryIdx = withoutHash.indexOf("?");
    const query = queryIdx >= 0 ? withoutHash.slice(queryIdx) : "";
    const purePath = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

    const cleanBase = stripLocalePrefix(purePath);
    const l = normalizeLocale(targetLang);

    if (!isLocalizedCorePath(cleanBase)) {
      return `${cleanBase}${query}${hash}`;
    }

    const localized =
      !showDefaultLang && l === defaultLang
        ? cleanBase
        : cleanBase === "/"
          ? `/${l}/`
          : `/${l}${cleanBase}`;

    return `${localized}${query}${hash}`;
  };
}

export interface HreflangAlternate {
  hreflang: string;
  href: string;
  locale: UiLocale | "x-default";
}

/** Builds bidirectional hreflang links for every language in the language selector + x-default. */
export function getHreflangAlternates(
  pathname: string,
  siteUrl = "https://brasizechecker.com"
): HreflangAlternate[] {
  const cleanSite = siteUrl.replace(/\/+$/, "");
  const cleanBase = stripLocalePrefix(pathname);

  if (!isLocalizedCorePath(cleanBase)) {
    const enHref = `${cleanSite}${cleanBase}`;
    return [
      { hreflang: "en", href: enHref, locale: "en" },
      { hreflang: "x-default", href: enHref, locale: "x-default" },
    ];
  }

  const translateDefault = useTranslatedPath("en");
  const alternates: HreflangAlternate[] = (Object.keys(languages) as UiLocale[]).map(
    (loc) => ({
      hreflang: hreflangMap[loc],
      href: `${cleanSite}${translateDefault(cleanBase, loc)}`,
      locale: loc,
    })
  );

  alternates.push({
    hreflang: "x-default",
    href: `${cleanSite}${cleanBase}`,
    locale: "x-default",
  });

  return alternates;
}

export function getClientDictionary(lang: UiLocale): Record<string, string> {
  return lang === defaultLang ? ui.en : { ...ui.en, ...(ui[lang] || {}) };
}

export function getPageBundle(lang: UiLocale): BscPagesBundle {
  return pageBundles[lang] || pageBundles[defaultLang];
}

/** Rewrites internal root links inside localized editorial HTML so language context never drops on click. */
export function localizeHtmlInternalLinks(html: string, lang: UiLocale): string {
  if (!html || lang === defaultLang) return html;
  const tp = useTranslatedPath(lang);
  return html.replace(/href="(\/[^"]*)"/g, (full, href) => {
    if (
      href.startsWith("/img/") ||
      href.startsWith("/images/") ||
      href.startsWith("/favicon") ||
      href.startsWith("/rss.xml") ||
      href.startsWith("/site.webmanifest") ||
      href.endsWith(".svg") ||
      href.endsWith(".png") ||
      href.endsWith(".jpg") ||
      href.endsWith(".ico")
    ) {
      return full;
    }
    return `href="${tp(href, lang)}"`;
  });
}
