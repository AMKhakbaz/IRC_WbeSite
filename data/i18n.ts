import type { Language } from '@/components/LanguageProvider'

export type TranslationMap = {
  nav: Record<'home' | 'blog' | 'tags' | 'projects' | 'about', string>
  home: {
    latest: string
    noPosts: string
    publishedOn: string
    readMore: string
    allPosts: string
  }
  accessibility: {
    toggleMenu: string
    readMoreFor: (title: string) => string
    allPosts: string
  }
  languageDropdown: {
    label: string
  }
}

export const translations: Record<Language, TranslationMap> = {
  en: {
    nav: {
      home: 'Home',
      blog: 'Blog',
      tags: 'Tags',
      projects: 'Projects',
      about: 'About',
    },
    home: {
      latest: 'Latest',
      noPosts: 'No posts found.',
      publishedOn: 'Published on',
      readMore: 'Read more →',
      allPosts: 'All Posts →',
    },
    accessibility: {
      toggleMenu: 'Toggle Menu',
      readMoreFor: (title: string) => `Read more: "${title}"`,
      allPosts: 'All posts',
    },
    languageDropdown: {
      label: 'Language:',
    },
  },
  fa: {
    nav: {
      home: 'خانه',
      blog: 'وبلاگ',
      tags: 'برچسب‌ها',
      projects: 'پروژه‌ها',
      about: 'درباره',
    },
    home: {
      latest: 'آخرین‌ها',
      noPosts: 'مطلبی پیدا نشد.',
      publishedOn: 'منتشر شده در',
      readMore: 'ادامه مطلب ←',
      allPosts: 'تمام نوشته‌ها ←',
    },
    accessibility: {
      toggleMenu: 'باز و بسته کردن منو',
      readMoreFor: (title: string) => `ادامه مطلب: "${title}"`,
      allPosts: 'همه نوشته‌ها',
    },
    languageDropdown: {
      label: 'زبان:',
    },
  },
}

export const getTranslations = (language: Language) => translations[language]

export const getLocaleForLanguage = (language: Language) =>
  language === 'fa' ? 'fa-IR' : 'en-US'
