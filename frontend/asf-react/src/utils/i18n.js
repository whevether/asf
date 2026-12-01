import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const LANGUAGES = ['cn', 'en'];
const NAMESPACE = 'translation';

i18n.use(initReactI18next).init({
  lng: 'cn',
  fallbackLng: 'cn',
  supportedLngs: LANGUAGES,
  resources: {},
  keySeparator: false,
  react: { useSuspense: false, bindI18nStore: 'added' },
  interpolation: { escapeValue: false },
});

// The API returns a complete catalog for each language under the translation namespace.
export const initI18n = (resources) => {
  if (!resources) return;
  for (const language of LANGUAGES) {
    i18n.removeResourceBundle(language, NAMESPACE);
    i18n.addResourceBundle(language, NAMESPACE, resources[language]?.[NAMESPACE] ?? {});
  }
};

export default i18n;
