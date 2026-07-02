import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Reveal } from '@/components/Reveal'
import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { approach, objectives, site } from '@/data/site'

export function About() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About — ${site.name}`,
    url: `${site.url}/about`,
    description:
      'The story, mission and objectives of Radical Change Network — a non-profit tackling plastic waste, sanitation and climate change in Africa.',
  }

  return (
    <>
      <Seo
        title="About"
        path="/about"
        description="Founded in 2018, Radical Change Network develops practical, lasting solutions to sanitation and climate change in Africa. Meet our mission, objectives and approach."
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="Who we are"
        title="Practical solutions for a continent's toughest challenges."
        lead="Radical Change Network is a non-profit championing behaviour change and promoting alternatives — because lasting environmental progress depends on people, policy and innovation moving together."
      />

      {/* Story */}
      <section className="container-page py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-5 prose-rcn">
            <h2 className="text-3xl font-semibold text-ink">Our story</h2>
            <p>
              Radical Change Network was established in {site.founded}, originally focused on
              advocating for policies to improve the management and repurposing of problematic and
              single-use plastics.
            </p>
            <p>
              Over the years our scope has expanded to address broader, connected issues — from
              sanitation to climate change. Today we work at local, national and international levels
              to create solutions that fit the real challenges African communities face.
            </p>
            <p>
              We are guided by a simple conviction:{' '}
              <span className="font-semibold text-ink">
                waste is a design problem, and behaviour is a solvable one.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-4xl border border-forest-100 bg-white p-8 shadow-soft">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-forest-600">
                At a glance
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-forest-100 pb-4">
                  <dt className="text-ink-muted">Founded</dt>
                  <dd className="font-semibold text-ink">{site.founded}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-forest-100 pb-4">
                  <dt className="text-ink-muted">Type</dt>
                  <dd className="font-semibold text-ink">Non-profit organisation</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-forest-100 pb-4">
                  <dt className="text-ink-muted">Based in</dt>
                  <dd className="font-semibold text-ink">{site.contact.address}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Focus</dt>
                  <dd className="text-right font-semibold text-ink">
                    Plastic waste · Sanitation · Climate
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-forest-100/50 py-16 md:py-24">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card h-full">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                <Icon name="leaf" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold">Our mission</h2>
              <p className="mt-3 prose-rcn">
                To develop practical and lasting solutions to tackle sanitation and climate change in
                Africa — reducing the harm of problematic plastics and building healthier communities.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card h-full">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                <Icon name="recycle" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold">Our vision</h2>
              <p className="mt-3 prose-rcn">
                An Africa where sustainable choices are the easy, default choice — where problematic
                plastics are designed out, and where waste is repurposed into lasting value.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Objectives */}
      <section className="container-page py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">What drives us</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Our objectives</h2>
            <p className="prose-rcn mt-4">
              Clear goals keep us accountable to the communities we serve.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {objectives.map((o) => (
                <li key={o} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-600 text-white">
                    <Icon name="check" size={16} />
                  </span>
                  <span className="text-ink-soft">{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-forest-950 py-16 text-forest-50 md:py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-forest-300">How we work</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Our approach to lasting change
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.step} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-forest-800 bg-forest-900 p-6">
                  <span className="font-display text-3xl font-semibold text-forest-400">
                    {a.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-200">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12">
            <Link to="/contact" className="btn bg-white text-forest-800 hover:bg-forest-50">
              Partner with us
              <Icon name="arrow-right" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
