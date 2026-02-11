import i18next from "i18next";
import ptBR from "./pt-BR.json";
import enUS from "./en-US.json";
import esES from "./es-ES.json";
import { AsyncLocalStorage } from "node:async_hooks";

export const SUPPORTED_LANGUAGES = ["pt-BR", "en-US", "es-ES"] as const;
export const DEFAULT_LANGUAGE = "pt-BR";

type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export type I18nStore = {
  lang: SupportedLanguage;
};

i18next.init({
  lng: "pt-BR",
  fallbackLng: "pt-BR",
  resources: {
    "pt-BR": { translation: ptBR },
    "en-US": { translation: enUS },
    "es-ES": { translation: esES },
  },
});

export const i18n = i18next;

export const setLocaleLanguage = new AsyncLocalStorage<I18nStore>();

export const translate = (key: string, lang: string = "pt-BR") => {
  const getLocaleLanguage = setLocaleLanguage.getStore()?.lang;
  const language = lang || getLocaleLanguage || DEFAULT_LANGUAGE;
  return i18n.getFixedT(language)("translation:" + key);
};

export const findCodesByTranslation = (
  searchTerm: string,
  scope: string,
  lang?: string,
): string[] => {
  const language =
    lang || setLocaleLanguage.getStore()?.lang || DEFAULT_LANGUAGE;

  const translations = i18n.getResourceBundle(language, "translation");

  if (!translations || !translations[scope]) {
    return [];
  }

  const scopeTranslations = translations[scope];
  const searchLower = searchTerm.toLocaleLowerCase(language);

  const matchingCodes: string[] = [];

  for (const [code, translatedValue] of Object.entries(scopeTranslations)) {
    if (typeof translatedValue === "string") {
      const valueLower = translatedValue.toLocaleLowerCase(language);
      if (valueLower.includes(searchLower)) {
        matchingCodes.push(code);
      }
    }
  }

  return matchingCodes;
};
