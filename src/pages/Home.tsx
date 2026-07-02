import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Seo } from '@/components/Seo'
import { Reveal } from '@/components/Reveal'
import { Icon } from '@/components/Icon'
import { pillars, stats, site } from '@/data/site'

export function Home() {
  const reduce = useReducedMotion()

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    description: site.description,
  }

  return (
    <>
      <Seo path="/" jsonLd={homeJsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-forest-100/70 via-forest-50 to-forest-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-forest-200/40 blur-3xl"
        />
        <div className="container-page grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <motion.p
              className="eyebrow"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Icon name="leaf" size={16} /> Non-profit · Est. {site.founded} · Africa
            </motion.p>

            <motion.h1
              className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              Championing behaviour change;{' '}
              <span className="text-forest-600">promoting alternatives.</span>
            </motion.h1>

            <motion.p
              className="prose-rcn mt-6 max-w-xl"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              We develop practical, lasting solutions to sanitation and climate change in Africa —
              tackling the plastic-waste crisis through behaviour change, alternatives, policy and
              innovation.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <Link to="/programs" className="btn-primary">
                Explore our programs
                <Icon name="arrow-right" size={18} />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Get involved
              </Link>
            </motion.div>
          </div>

          {/* Decorative hero card */}
          <motion.div
            className="relative"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rounded-4xl border border-forest-100 bg-white p-8 shadow-lift">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                  <Icon name="recycle" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-forest-700">{site.campaign.name}</p>
                  <p className="text-xs text-ink-muted">Our flagship movement</p>
                </div>
              </div>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                From problematic plastic to valuable products — we turn waste into worth, and habits
                into lasting change across the continent.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-4">
                {stats.slice(0, 2).map((s) => (
                  <div key={s.label} className="rounded-2xl bg-forest-50 p-4">
                    <dt className="text-2xl font-semibold text-forest-700">{s.value}</dt>
                    <dd className="mt-1 text-xs text-ink-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section aria-label="Our impact at a glance" className="border-y border-forest-100 bg-white">
        <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="text-center">
              <p className="font-display text-3xl font-semibold text-forest-700 sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mission intro */}
      <section className="container-page py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              A cleaner, healthier future — built on changed behaviour.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 prose-rcn">
              <p>
                Radical Change Network began in {site.founded} advocating for better management and
                repurposing of problematic and single-use plastics. Since then our scope has grown to
                address the broader challenges of sanitation and climate change across Africa.
              </p>
              <p>
                We believe the plastic-waste crisis is solved not by any single fix, but by aligning{' '}
                <span className="font-semibold text-ink">people, policy and innovation</span>. That
                is why we work across four connected pillars — so change takes root and lasts.
              </p>
              <Link to="/about" className="btn-ghost -ml-2">
                Read our story
                <Icon name="arrow-right" size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-forest-100/50 py-20 md:py-28">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Four pillars of action</h2>
            <p className="prose-rcn mt-4">
              Each pillar reinforces the others — from the lab bench to the ballot box to the street.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.06}>
                <article className="card h-full">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                    <Icon name={p.icon} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-ink-soft">{p.summary}</p>
                  <Link
                    to="/programs"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-700 hover:gap-2"
                  >
                    Learn more <Icon name="arrow-right" size={16} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Campaign highlight */}
      <section className="container-page py-20 md:py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-forest-700 px-8 py-14 text-center text-forest-50 md:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-forest-500/40 blur-3xl"
            />
            <p className="eyebrow justify-center text-forest-200">Flagship campaign</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              {site.campaign.name}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-forest-100">
              {site.campaign.blurb}
            </p>
            <div className="mt-8 flex justify-center">
              <Link to="/contact" className="btn bg-white text-forest-800 hover:bg-forest-50">
                Join the movement
                <Icon name="arrow-right" size={18} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
