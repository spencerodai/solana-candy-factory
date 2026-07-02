import { Helmet } from 'react-helmet-async'
import { site } from '@/data/site'

type Props = {
  title?: string
  description?: string
  /** Path only, e.g. "/about". Used to build the canonical URL. */
  path?: string
  /** Optional JSON-LD object injected into the head. */
  jsonLd?: Record<string, unknown>
  noindex?: boolean
}

/**
 * Per-route <head> management: title, description, canonical, Open Graph,
 * Twitter and optional structured data.
 */
export function Seo({ title, description, path = '/', jsonLd, noindex }: Props) {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`
  const desc = description ?? site.description
  const canonical = `${site.url}${path === '/' ? '' : path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={canonical} />

      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
