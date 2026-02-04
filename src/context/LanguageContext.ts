import { createContext } from 'react';

export type Lang = 'en' | 'ta' | 'hi';

export const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}>({
  lang: 'en',
  setLang: () => void 0,
  t: (k: string) => k
});
