
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { translations } from '@/lib/i18n';

type Language = 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr' | 'gu' | 'kn' | 'ml';

const availableLanguages: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी', // Hindi
  bn: 'বাংলা', // Bengali
  ta: 'தமிழ்', // Tamil
  te: 'తెలుగు', // Telugu
  mr: 'मराठी', // Marathi
  gu: 'ગુજરાતી', // Gujarati
  kn: 'ಕನ್ನಡ', // Kannada
  ml: 'മലയാളം', // Malayalam
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  availableLanguages: Record<Language, string>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const getInitialLanguage = (): Language => {
    if (typeof window !== 'undefined') {
        const storedLang = localStorage.getItem('kisan-language');
        if (storedLang && availableLanguages.hasOwnProperty(storedLang)) {
            return storedLang as Language;
        }
    }
    return 'en'; // Default language
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setLanguageState(getInitialLanguage());
    setIsHydrated(true);
  }, []);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    if (typeof window !== 'undefined') {
        localStorage.setItem('kisan-language', newLanguage);
    }
  };
  
  if (!isHydrated) {
    // Render nothing on the server and initial client render to avoid mismatch
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, availableLanguages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
