'use client'

import { ReactNode, useEffect, useMemo } from 'react'
import clsx from 'clsx'
import { useLanguage } from './LanguageProvider'

type Props = {
  children: ReactNode
}

const LTR_PADDING = 'pl-[calc(100vw-100%)]'
const RTL_PADDING = 'pr-[calc(100vw-100%)]'

const LanguageLayout = ({ children }: Props) => {
  const { language, direction } = useLanguage()
  const isRTL = direction === 'rtl'

  useEffect(() => {
    if (typeof document === 'undefined') return

    const root = document.documentElement
    root.lang = language
    root.dir = direction

    const body = document.body
    body.classList.remove(LTR_PADDING, RTL_PADDING, 'rtl-body', 'ltr-body')
    body.classList.add(isRTL ? RTL_PADDING : LTR_PADDING, isRTL ? 'rtl-body' : 'ltr-body')
  }, [direction, isRTL, language])

  const containerClasses = useMemo(
    () =>
      clsx(
        'flex min-h-screen w-full flex-col',
        isRTL ? 'items-end text-right' : 'items-start text-left'
      ),
    [isRTL]
  )

  return (
    <div className={containerClasses} dir={direction}>
      {children}
    </div>
  )
}

export default LanguageLayout
