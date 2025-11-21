
import React, { createContext, useContext, useState } from 'react';
import { UI_STRINGS } from '../data/constants';
import { Language, UIStrings } from '../data/types';

const LanguageContext = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: UIStrings;
}>({
  lang: 'es',
  setLang: () => {},
  t: UI_STRINGS['es']
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('es');

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_STRINGS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
