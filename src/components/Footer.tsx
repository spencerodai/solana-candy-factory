import { Link } from 'react-router-dom'
import { nav, site, socials } from '@/data/site'
import { Logo } from './Logo'
import { Icon } from './Icon'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-forest-100 bg-forest-950 text-forest-100">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="[&_span]:text-forest-50 [&_.text-ink]:text-white [&_.text-forest-600]:text-forest-300">
            <Logo />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-forest-200">
            {site.description}
          </p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-forest-300">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-forest-300">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.to}>
                <Link className="text-forest-100 hover:text-white hover:underline" to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-forest-300">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-forest-300" />
              <a className="hover:underline" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-forest-300" />
              <a className="hover:underline" href={`tel:${site.contact.phoneHref}`}>
                {site.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-forest-300" />
              <span>{site.contact.address}</span>
            </li>
          </ul>

          <ul className="mt-6 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} — ${s.handle}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest-700 text-forest-100 transition-colors hover:border-forest-400 hover:bg-forest-800 hover:text-white"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-forest-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-forest-300 sm:flex-row">
          <p>
            © {site.founded}–{currentYear} {site.name}. All rights reserved.
          </p>
          <p>Championing behaviour change; promoting alternatives.</p>
        </div>
      </div>
    </footer>
  )
}
