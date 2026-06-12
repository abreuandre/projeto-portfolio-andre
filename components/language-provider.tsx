'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { content, type Lang } from '@/lib/content'

type Dict = (typeof content)['pt']

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: Dict
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt')

  useEffect(() => {
    const stored = window.localStorage.getItem('lang') as Lang | null
    if (stored === 'pt' || stored === 'en') {
      setLangState(stored)
    } else if (navigator.language.startsWith('en')) {
      setLangState('en')
    }
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    window.localStorage.setItem('lang', next)
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en'
  }

  const toggleLang = () => setLang(lang === 'pt' ? 'en' : 'pt')

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t: content[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
