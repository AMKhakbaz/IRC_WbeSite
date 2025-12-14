'use client'

import { Inter } from 'next/font/google'
import SectionContainer from './SectionContainer'
import Footer from './Footer'
import { ReactNode } from 'react'
import Header from './Header'
import { useLanguage } from './LanguageProvider'
import clsx from 'clsx'

interface Props {
  children: ReactNode
}

const inter = Inter({
  subsets: ['latin'],
})

const LayoutWrapper = ({ children }: Props) => {
  const { direction } = useLanguage()
  const isRTL = direction === 'rtl'

  return (
    <SectionContainer>
      <div
        className={clsx(
          inter.className,
          'flex h-screen w-full flex-col justify-between font-sans',
          isRTL ? 'items-end text-right' : 'items-start text-left'
        )}
        dir={direction}
      >
        <Header />
        <main className="mb-auto w-full">{children}</main>
        <Footer />
      </div>
    </SectionContainer>
  )
}

export default LayoutWrapper
