import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "ru" | "sr" | "zh" | "de" | "ar";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  tData: (key: string) => any;
  t: (key: string) => string;
  tArray: (key: string) => string[];
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};

// Deep get helper
const get = (obj: any, path: string): any => {
  return path.split(".").reduce((o, k) => o?.[k], obj);
};

import { translations } from "@/i18n/translations";

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>("en");

  const t = (key: string): string => {
    const val = get(translations[lang], key) ?? get(translations.en, key);
    return typeof val === "string" ? val : key;
  };

  const tArray = (key: string): string[] => {
    const val = get(translations[lang], key) ?? get(translations.en, key);
    return Array.isArray(val) ? val : [];
  };

  const tData = (key: string): any => {
    return get(translations[lang], key) ?? get(translations.en, key);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tArray, tData }}>
      <div dir={lang === "ar" ? "rtl" : "ltr"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};
