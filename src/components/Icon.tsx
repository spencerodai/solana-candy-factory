import type { SVGProps } from 'react'

export type IconName =
  | 'lightbulb'
  | 'scale'
  | 'megaphone'
  | 'network'
  | 'leaf'
  | 'recycle'
  | 'arrow-right'
  | 'mail'
  | 'phone'
  | 'pin'
  | 'menu'
  | 'close'
  | 'linkedin'
  | 'twitter'
  | 'facebook'
  | 'check'

/**
 * Inline SVG icon set — no icon-font dependency, fully tree-shaken,
 * and decorative by default (aria-hidden unless a title is supplied).
 */
const paths: Record<IconName, JSX.Element> = {
  lightbulb: (
    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z" />
  ),
  scale: (
    <>
      <path d="M12 3v18M7 21h10M3 7h18M6 7l-3 6a3 3 0 0 0 6 0L6 7ZM18 7l-3 6a3 3 0 0 0 6 0l-3-6Z" />
    </>
  ),
  megaphone: (
    <path d="M3 11v2a1 1 0 0 0 1 1h2l9 5V5L6 10H4a1 1 0 0 0-1 1ZM19 8a4 4 0 0 1 0 8M8 14v4a2 2 0 0 0 4 0" />
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M12 7.5 6.5 17M12 7.5 17.5 17M7.5 19h9" />
    </>
  ),
  leaf: <path d="M11 20A7 7 0 0 1 4 13c0-6 7-9 16-9 0 9-3 16-9 16ZM4 20c2-6 6-9 11-11" />,
  recycle: (
    <path d="M7 19H4.8a2 2 0 0 1-1.7-3l1.6-2.8M10 5l-1.1-2M14 5l1.4 2.5a2 2 0 0 1 0 2l-.7 1.2M16.5 15l1.9-1.1M9 21l-1.9-1.1M20 15l1.2 2a2 2 0 0 1-1.7 3H17M9 9 7 5" />
  ),
  'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.8 9.8a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m4 12 5 5 11-11" />,
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v6M8 7v.01M12 16v-3a2 2 0 0 1 4 0v3M12 16v-6" />
    </>
  ),
  twitter: (
    <path d="M4 4l7 9.5M4 20l6.5-7M20 4l-7 8m0 0L20 20h-3.5L4 4h3.5L13 12Z" />
  ),
  facebook: (
    <path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2.2l.3-3H14v-2a.5.5 0 0 1 .5-.5H14Z" />
  ),
}

type Props = SVGProps<SVGSVGElement> & {
  name: IconName
  /** Accessible label; when omitted the icon is treated as decorative. */
  title?: string
  size?: number
}

export function Icon({ name, title, size = 24, className, ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={className}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  )
}
