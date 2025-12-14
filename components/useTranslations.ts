'use client'

import { getTranslations } from '@/data/i18n'
import { useLanguage } from './LanguageProvider'

const useTranslations = () => {
  const { language } = useLanguage()
  return getTranslations(language)
}

export default useTranslations
