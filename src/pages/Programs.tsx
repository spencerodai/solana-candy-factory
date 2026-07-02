import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Reveal } from '@/components/Reveal'
import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { pillars, site } from '@/data/site'

export function Programs() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Programs — Radical Change Network',
    itemListElement: pillars.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      description: p.summary,
    })),
  }

  return (
    <>
      <Seo
        title="Programs"
        path="/programs"
        description="Our four pillars of action: Innovation & Technology, Policy & Advocacy, Public Awareness, and Stakeholder Collaboration — tackling plastic waste across Africa."
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="What we do"
        title="Programs that turn waste into worth."
        lead="We tackle the plastic-waste crisis from every angle. Each programme is a pillar — and together they form a strategy that changes behaviour and creates alternatives that last."
      />

      {/* Pillars detailed */}
      <section className="container-page py-16 md:py-24">
        <div className="space-y-6">
          {pillars.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <article
                id={p.id}
                className="grid gap-6 rounded-4xl border border-forest-100 bg-white p-8 shadow-soft md:grid-cols-[auto_1fr] md:p-10"
              >
                <div className="flex md:block">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-forest-100 text-forest-700">
                    <Icon name={p.icon} size={30} />
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-semibold text-forest-400">
                      Pillar {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">{p.title}</h2>
                  <p className="prose-rcn mt-3">{p.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Campaign feature */}
      <section className="bg-forest-100/50 py-16 md:py-24">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Flagship campaign</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{site.campaign.name}</h2>
            <p className="prose-rcn mt-4">{site.campaign.blurb}</p>
            <p className="prose-rcn mt-4">
              The campaign brings our pillars to life on the ground — nudging everyday choices toward
              paper and other eco-friendly alternatives, and showing that a plastic-free habit is
              within everyone's reach.
            </p>
            <Link to="/contact" className="btn-primary mt-6">
              Support the campaign
              <Icon name="arrow-right" size={18} />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-4xl border border-forest-100 bg-white p-8 shadow-soft">
              <ul className="space-y-5">
                {[
                  'Repurpose problematic plastics into construction, textile and industrial materials.',
                  'Promote accessible, eco-friendly substitutes for single-use plastics.',
                  'Educate communities on the health and environmental cost of plastic waste.',
                  'Convene stakeholders across the full plastic value chain.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-600 text-white">
                      <Icon name="check" size={14} />
                    </span>
                    <span className="text-ink-soft">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16 md:py-24">
        <Reveal>
          <div className="rounded-4xl bg-forest-700 px-8 py-14 text-center text-forest-50 md:px-16">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Have an idea, or want to collaborate?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-forest-100">
              We work with communities, businesses, researchers and governments across Africa.
              Let's build lasting change together.
            </p>
            <Link to="/contact" className="btn mt-8 bg-white text-forest-800 hover:bg-forest-50">
              Start a conversation
              <Icon name="arrow-right" size={18} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
