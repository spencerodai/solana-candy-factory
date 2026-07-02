import { site } from '@/data/site'

type Props = {
  /** Render just the mark, or the mark + wordmark. */
  variant?: 'full' | 'mark'
  className?: string
}

/**
 * Brand mark: a leaf inside a recycling-loop circle, echoing the network's
 * focus on renewal and repurposing. Wordmark uses the display serif.
 */
export function Logo({ variant = 'full', className }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ''}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        role="img"
        aria-label={`${site.name} logo`}
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="19" fill="#12603e" />
        <path
          d="M20 29c-4.5 0-8-3.6-8-8 0-4.6 5-7 12-7 0 6.9-2.3 12-4 15Z"
          fill="#7ecfa4"
        />
        <path
          d="M12 21c1.6-4.6 4.7-7 8.5-8.5"
          stroke="#eefaf3"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {variant === 'full' && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold text-ink">Radical Change</span>
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-forest-600">
            Network
          </span>
        </span>
      )}
    </span>
  )
}
