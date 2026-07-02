import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Icon } from '@/components/Icon'

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex />
      <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-display text-7xl font-semibold text-forest-300">404</p>
        <h1 className="mt-4 text-3xl font-semibold">This page couldn't be found.</h1>
        <p className="prose-rcn mt-4 max-w-md">
          The page you're looking for may have moved or no longer exists. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            <Icon name="arrow-right" size={18} className="rotate-180" />
            Back to home
          </Link>
          <Link to="/contact" className="btn-secondary">
            Contact us
          </Link>
        </div>
      </section>
    </>
  )
}
