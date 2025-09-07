import { create } from "zustand";
import { persist } from "zustand/middleware";
import { languageTexts } from "../Constants/languageTexts";

export type Language = "ko" | "ja" | "en";

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "ko",
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "language-storage",
    }
  )
);

export const getText = (key: string): string => {
  const { language } = useLanguageStore.getState();
  const keys = key.split('.');
  let value: any = languageTexts[language];
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      console.warn(`Key "${key}" not found in language texts`);
      return key;
    }
  }
  
  return typeof value === 'string' ? value : key;
};
