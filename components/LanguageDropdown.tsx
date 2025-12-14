'use client'

import { useState } from 'react'
import { useLanguage } from './LanguageProvider'
import clsx from 'clsx'
import useTranslations from './useTranslations'

type LanguageOption = {
  label: string
  value: 'en' | 'fa'
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { label: 'En', value: 'en' },
  { label: 'Fa', value: 'fa' },
]

type LanguageDropdownProps = {
  onSelect?: () => void
}

const LanguageDropdown = ({ onSelect }: LanguageDropdownProps) => {
  const { language, direction, setLanguage } = useLanguage()
  const t = useTranslations()
  const [isOpen, setIsOpen] = useState(false)
  const isRTL = direction === 'rtl'

  const handleSelect = (value: 'en' | 'fa') => {
    setLanguage(value)
    setIsOpen(false)
    onSelect?.()
  }

  return (
    <div className="relative text-sm">
      <button
        type="button"
        className={clsx(
          'hover:text-primary-500 dark:hover:text-primary-400 flex items-center rounded-md px-3 py-2 font-medium text-gray-900 transition-colors dark:text-gray-100',
          isRTL ? 'flex-row-reverse text-right' : 'text-left'
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={clsx('font-semibold uppercase', isRTL ? 'ml-1' : 'mr-1')}>{language}</span>
        <span className={clsx(isRTL ? 'ml-1' : 'mr-1')}>{t.languageDropdown.label}</span>
        <svg
          className={clsx('h-4 w-4', isRTL ? 'mr-1 rotate-180' : 'ml-1')}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      {isOpen ? (
        <div
          className={clsx(
            'absolute mt-2 w-28 rounded-md border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900',
            isRTL ? 'left-0 text-right' : 'right-0'
          )}
        >
          <ul className="py-1" role="listbox" aria-label="Language selector">
            {LANGUAGE_OPTIONS.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  className={clsx(
                    'block w-full px-4 py-2 text-gray-900 transition-colors dark:text-gray-100',
                    language === option.value
                      ? 'bg-primary-100 dark:bg-primary-900/40'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800',
                    isRTL ? 'text-right' : 'text-left'
                  )}
                  role="option"
                  aria-selected={language === option.value}
                  onClick={() => handleSelect(option.value)}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export default LanguageDropdown
