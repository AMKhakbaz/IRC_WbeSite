'use client'

import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Logo from '@/data/logo.svg'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import LanguageDropdown from './LanguageDropdown'
import { useLanguage } from './LanguageProvider'
import clsx from 'clsx'
import useTranslations from './useTranslations'

const Header = () => {
  const { direction } = useLanguage()
  const t = useTranslations()
  const isRTL = direction === 'rtl'

  const headerClass = clsx(
    'flex w-full items-center bg-white py-10 dark:bg-gray-950',
    isRTL ? 'flex-row-reverse text-right' : 'justify-between text-left',
    siteMetadata.stickyNav && 'sticky top-0 z-50'
  )

  return (
    <header className={headerClass}>
      <Link href="/" aria-label={siteMetadata.headerTitle}>
        <div className={clsx('flex items-center justify-between', isRTL && 'flex-row-reverse')}>
          <div className={clsx(isRTL ? 'ml-3' : 'mr-3')}>
            <Logo />
          </div>
          {typeof siteMetadata.headerTitle === 'string' ? (
            <div className="hidden h-6 text-2xl font-semibold sm:block">
              {siteMetadata.headerTitle}
            </div>
          ) : (
            siteMetadata.headerTitle
          )}
        </div>
      </Link>
      <div
        className={clsx(
          'flex items-center leading-5 sm:gap-6',
          isRTL ? 'flex-row-reverse gap-4 sm:-ml-6' : 'gap-4 sm:-mr-6'
        )}
      >
        <div
          className={clsx(
            'no-scrollbar hidden max-w-40 items-center gap-x-4 overflow-x-auto sm:flex md:max-w-72 lg:max-w-96',
            isRTL && 'flex-row-reverse justify-end'
          )}
        >
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="hover:text-primary-500 dark:hover:text-primary-400 m-1 font-medium text-gray-900 dark:text-gray-100"
              >
                {t.nav[link.key]}
              </Link>
            ))}
        </div>
        <SearchButton />
        <LanguageDropdown />
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
