/* ==========================================================================
   i18n Configuration (react-i18next)
   ============================================================================ */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './resources/en.json';
import hi from './resources/hi.json';
import or from './resources/or.json';

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  or: { translation: or },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['en', 'hi', 'or'],
    defaultNS: 'translation',
    ns: ['translation'],

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'psyren-language',
    },

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  });

export default i18n;