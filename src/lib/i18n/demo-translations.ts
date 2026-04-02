import {
  Children,
  cloneElement,
  isValidElement,
  type ReactNode
} from "react";

import type { Locale } from "@/lib/i18n/config";
import {
  demoEnglishTranslationMap,
  demoSpanishTranslationMap
} from "@/lib/i18n/demo-translation-map";
import {
  demoEnglishTranslationOverrides,
  demoSpanishTranslationOverrides
} from "@/lib/i18n/demo-translation-overrides";
import { localizeHref as localizePublicHref } from "@/lib/i18n/routes";

const localizedObjectCaches: Record<Locale, WeakMap<object, unknown>> = {
  es: new WeakMap<object, unknown>(),
  en: new WeakMap<object, unknown>()
};
const nonTranslatableProps = new Set([
  "action",
  "animate",
  "as",
  "className",
  "color",
  "controls",
  "d",
  "data",
  "defaultValue",
  "exit",
  "fill",
  "htmlFor",
  "id",
  "initial",
  "layoutId",
  "method",
  "name",
  "path",
  "priority",
  "rel",
  "role",
  "sizes",
  "src",
  "style",
  "target",
  "type",
  "value",
  "variant",
  "viewBox",
  "whileHover",
  "whileTap"
]);
const sortedEntriesCache: Record<Locale, Array<[string, string]> | null> = {
  es: null,
  en: null
};
const translationTargetsCache: Record<Locale, Set<string> | null> = {
  es: null,
  en: null
};
const mergedTranslationMaps: Record<Locale, Map<string, string> | null> = {
  es: null,
  en: null
};

function getTranslationMap(locale: Locale) {
  if (!mergedTranslationMaps[locale]) {
    mergedTranslationMaps[locale] = new Map<string, string>([
      ...(locale === "en" ? demoEnglishTranslationMap : demoSpanishTranslationMap),
      ...(locale === "en" ? demoEnglishTranslationOverrides : demoSpanishTranslationOverrides)
    ]);
  }

  return mergedTranslationMaps[locale] ?? new Map<string, string>();
}

function getTranslationTargets(locale: Locale) {
  if (!translationTargetsCache[locale]) {
    translationTargetsCache[locale] = new Set(getTranslationMap(locale).values());
  }

  return translationTargetsCache[locale] ?? new Set<string>();
}

function getSortedEntries(locale: Locale) {
  if (!sortedEntriesCache[locale]) {
    sortedEntriesCache[locale] = [...getTranslationMap(locale).entries()].sort(
      ([left], [right]) => right.length - left.length
    );
  }

  return sortedEntriesCache[locale] ?? [];
}

function translateStringForLocale(value: string, locale: Locale) {
  const translationMap = getTranslationMap(locale);
  const translationEntries = getSortedEntries(locale);
  const exact = translationMap.get(value);

  if (exact) {
    return exact;
  }

  if (getTranslationTargets(locale).has(value)) {
    return value;
  }

  let translated = value;

  for (const [source, target] of translationEntries) {
    if (!source || !translated.includes(source)) {
      continue;
    }

    translated = translated.split(source).join(target);
  }

  return translated;
}

function translateValueForLocale<T>(value: T, locale: Locale): T {
  if (typeof value === "string") {
    return translateStringForLocale(value, locale) as T;
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const localizedObjectCache = localizedObjectCaches[locale];
  const cached = localizedObjectCache.get(value as object);

  if (cached) {
    return cached as T;
  }

  if (Array.isArray(value)) {
    const translatedArray = value.map((item) => translateValueForLocale(item, locale)) as T;
    localizedObjectCache.set(value as object, translatedArray);
    return translatedArray;
  }

  const translatedEntries = Object.entries(value).map(([key, entryValue]) => [
    key,
    translateValueForLocale(entryValue, locale)
  ]);
  const translatedObject = Object.fromEntries(translatedEntries) as T;
  localizedObjectCache.set(value as object, translatedObject);
  return translatedObject;
}

export function localizeDemoContent<T>(value: T, locale: Locale = "es") {
  if (getTranslationMap(locale).size === 0) {
    return value;
  }

  return translateValueForLocale(value, locale);
}

export function localizeDemoString(value: string, locale: Locale = "es") {
  if (getTranslationMap(locale).size === 0) {
    return value;
  }

  return translateStringForLocale(value, locale);
}

function shouldTranslateProp(key: string) {
  if (key === "children") {
    return false;
  }

  if (key === "href" || key.endsWith("Href")) {
    return false;
  }

  if (key.startsWith("data-") || key.startsWith("aria-")) {
    return key === "aria-label" || key === "aria-description";
  }

  return !nonTranslatableProps.has(key);
}

type DemoNodeLocalizationOptions = {
  locale?: Locale;
  localizeHref?: (href: string) => string;
};

export function localizeDemoNode(
  node: ReactNode,
  { locale = "es", localizeHref }: DemoNodeLocalizationOptions = {}
): ReactNode {
  const localizeNodeHref = localizeHref ?? ((href: string) => localizePublicHref(href, locale));

  if (typeof node === "string") {
    return localizeDemoString(node, locale);
  }

  if (
    node == null ||
    typeof node === "number" ||
    typeof node === "boolean"
  ) {
    return node;
  }

  if (Array.isArray(node)) {
    return node.map((child) => localizeDemoNode(child, { locale, localizeHref }));
  }

  if (!isValidElement(node)) {
    return node;
  }

  const nextProps: Record<string, unknown> = {};
  let shouldClone = false;

  for (const [key, value] of Object.entries(node.props as Record<string, unknown>)) {
    if (key === "children") {
      const localizedChildren = Children.map(value as ReactNode, (child) =>
        localizeDemoNode(child, { locale, localizeHref })
      );

      if (localizedChildren !== value) {
        nextProps.children = localizedChildren;
        shouldClone = true;
      }

      continue;
    }

    if (typeof value === "string" && key === "href") {
      const localizedHref = localizeNodeHref(value);

      if (localizedHref !== value) {
        nextProps[key] = localizedHref;
        shouldClone = true;
      }

      continue;
    }

    if (typeof value === "string" && shouldTranslateProp(key)) {
      const localizedValue = localizeDemoString(value, locale);

      if (localizedValue !== value) {
        nextProps[key] = localizedValue;
        shouldClone = true;
      }
    }
  }

  if (!shouldClone) {
    return node;
  }

  return cloneElement(node, nextProps);
}
