export const siteOrigin = 'https://mariamartucci.com'

export const editions = [
  { locale: 'en', language: 'en', name: 'English', navigationLabel: 'Read in another language' },
  { locale: 'it', language: 'it', name: 'Italiano', navigationLabel: 'Leggi in un’altra lingua' },
  { locale: 'es', language: 'es', name: 'Español', navigationLabel: 'Leer en otro idioma' },
  { locale: 'fr', language: 'fr', name: 'Français', navigationLabel: 'Lire dans une autre langue' },
  { locale: 'zh', language: 'zh-Hans', name: '中文', navigationLabel: '阅读其他语言版本' },
]

export function getPageEdition(pathname) {
  const [, first, second] = pathname.split('/')
  const edition = editions.find(({ locale }) => locale !== 'en' && locale === first)
  return edition
    ? { edition, chapter: second || '' }
    : { edition: editions[0], chapter: first || '' }
}

export function editionPath(locale, chapter) {
  const prefix = locale === 'en' ? '' : `/${locale}`
  return chapter ? `${prefix}/${chapter}` : prefix || '/'
}
