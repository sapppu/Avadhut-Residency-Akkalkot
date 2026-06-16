import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "en" | "mr";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  showPicker: boolean;
  setShowPicker: (v: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem("lang") as Lang) || "en";
  });
  const [showPicker, setShowPicker] = useState(() => {
    return !localStorage.getItem("lang");
  });
  const [translations, setTranslations] = useState<Record<string, Record<string, string>>>({});

  useEffect(() => {
    import("./translations").then((mod) => setTranslations(mod.translations));
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  const t = (key: string): string => {
    return translations[key]?.[lang] || translations[key]?.["en"] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, showPicker, setShowPicker }}>
      {children}
    </LanguageContext.Provider>
  );
}
