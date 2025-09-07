import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'ko' | 'ja' | 'en';

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'ko', 
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'language-storage',
    }
  )
);

export const getText = (key: string): any => {
  const { language } = useLanguageStore.getState();
  return key;
};