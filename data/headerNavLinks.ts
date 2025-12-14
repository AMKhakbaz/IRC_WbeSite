type NavKey = 'home' | 'blog' | 'tags' | 'projects' | 'about'

const headerNavLinks: { href: string; key: NavKey }[] = [
  { href: '/', key: 'home' },
  { href: '/blog', key: 'blog' },
  { href: '/tags', key: 'tags' },
  { href: '/projects', key: 'projects' },
  { href: '/about', key: 'about' },
]

export default headerNavLinks
