import Head from 'next/head'
import { useRouter } from 'next/router'
import { editionPath, editions, getPageEdition, siteOrigin } from '../lib/site'

export default function SearchMetadata({ title, description }) {
  const { edition, chapter } = getPageEdition(useRouter().pathname)
  const canonical = siteOrigin + editionPath(edition.locale, chapter)

  return (
    <Head>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={canonical} />
      {editions.map(({ locale, language }) => (
        <link
          key={language}
          rel="alternate"
          hrefLang={language}
          href={siteOrigin + editionPath(locale, chapter)}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={siteOrigin + editionPath('en', chapter)} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={siteOrigin + '/static/maria-martucci.jpg'} />
    </Head>
  )
}
