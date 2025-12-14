'use client'

import clsx from 'clsx'
import { ReactNode } from 'react'
import { useLanguage } from './LanguageProvider'

interface Props {
  children: ReactNode
}

export default function SectionContainer({ children }: Props) {
  const { direction } = useLanguage()
  const isRTL = direction === 'rtl'

  return (
    <section
      className={clsx(
        'mx-auto flex w-full max-w-3xl flex-col px-4 sm:px-6 xl:max-w-5xl xl:px-0',
        isRTL ? 'items-end text-right' : 'items-start text-left'
      )}
      dir={direction}
    >
      {children}
    </section>
  )
}
