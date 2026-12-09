import { useRouter } from 'next/router'
import { editionPath, editions, getPageEdition } from '../lib/site'

export default function EditionLinks({ style, linkStyle }) {
  const { edition, chapter } = getPageEdition(useRouter().pathname)

  return (
    <nav aria-label={edition.navigationLabel} style={style}>
      {editions.map(({ locale, language, name }, index) => (
        <span key={locale}>
          {index > 0 && <span aria-hidden="true"> | </span>}
          <a
            href={editionPath(locale, chapter)}
            hrefLang={language}
            lang={language}
            aria-current={edition.locale === locale ? 'page' : undefined}
            style={linkStyle}
          >
            {name}
          </a>
        </span>
      ))}
    </nav>
  )
}
