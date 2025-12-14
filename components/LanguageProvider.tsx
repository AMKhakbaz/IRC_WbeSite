'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export type Language = 'en' | 'fa'

type LanguageContextValue = {
  language: Language
  direction: 'ltr' | 'rtl'
  setLanguage: (locale: Language) => void
}

const STORAGE_KEY = 'language'

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en')
  const [hasHydrated, setHasHydrated] = useState(false)
  const direction = language === 'fa' ? 'rtl' : 'ltr'

  useEffect(() => {
    if (typeof window === 'undefined') return
    const storedLanguage = window.localStorage.getItem(STORAGE_KEY) as Language | null
    if (storedLanguage === 'en' || storedLanguage === 'fa') {
      setLanguageState(storedLanguage)
    }
    setHasHydrated(true)
  }, [])

  useEffect(() => {
    if (!hasHydrated || typeof window === 'undefined') return
    window.localStorage.setItem(STORAGE_KEY, language)
  }, [hasHydrated, language])

  const setLanguage = useCallback((locale: Language) => {
    setLanguageState(locale)
  }, [])

  const value = useMemo(
    () => ({
      language,
      direction,
      setLanguage,
    }),
    [direction, language, setLanguage]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
