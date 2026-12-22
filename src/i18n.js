import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import detector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import tr from './locales/tr.json';

// The translations are part of the app bundle, so they are ready before the
// first render. The app does not need to load them or wait for them.
i18n
  .use(detector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      tr: { translation: tr },
    },
    load: 'languageOnly',
    fallbackLng: 'en',
    supportedLngs: ['en', 'tr'],
    initAsync: false,
  });

export default i18n;
