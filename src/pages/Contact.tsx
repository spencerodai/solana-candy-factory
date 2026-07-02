import { useState, type FormEvent } from 'react'
import { Seo } from '@/components/Seo'
import { Reveal } from '@/components/Reveal'
import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { site, socials } from '@/data/site'
import { trackEvent } from '@/lib/analytics'

type Status = 'idle' | 'submitting' | 'success' | 'error'

// Optional form backend (e.g. Formspree, Basin, Web3Forms). If unset, the form
// validates and confirms locally without sending — safe for previews.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact — ${site.name}`,
    url: `${site.url}/contact`,
  }

  const validate = (data: FormData) => {
    const next: Record<string, string> = {}
    const name = (data.get('name') as string)?.trim()
    const email = (data.get('email') as string)?.trim()
    const message = (data.get('message') as string)?.trim()
    if (!name) next.name = 'Please tell us your name.'
    if (!email) next.email = 'Please add an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'That email looks incomplete.'
    if (!message || message.length < 10) next.message = 'A short message (10+ characters) helps us respond.'
    return next
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Honeypot: bots fill hidden fields; humans don't.
    if ((data.get('company') as string)?.length) return

    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      // Move focus to first invalid field for keyboard/AT users.
      const firstKey = Object.keys(found)[0]
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus()
      return
    }

    setStatus('submitting')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        // No backend configured — simulate a successful, local confirmation.
        await new Promise((r) => setTimeout(r, 600))
      }
      trackEvent('contact_submit')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (name: string) =>
    `mt-1.5 w-full rounded-2xl border bg-white px-4 py-3 text-ink shadow-sm transition-colors placeholder:text-ink-muted/70 focus-visible:border-forest-600 ${
      errors[name] ? 'border-red-400' : 'border-forest-200'
    }`

  return (
    <>
      <Seo
        title="Contact"
        path="/contact"
        description="Get in touch with Radical Change Network — partner with us, support the Let's Go Paper Again campaign, or say hello. Based in Atomic, Accra, Ghana."
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="Get involved"
        title="Let's build lasting change together."
        lead="Whether you're a community leader, business, researcher, funder or a curious neighbour — we'd love to hear from you."
      />

      <section className="container-page grid gap-12 py-16 md:grid-cols-[1fr_1.1fr] md:py-24">
        {/* Contact details */}
        <Reveal>
          <h2 className="text-2xl font-semibold">Reach us directly</h2>
          <p className="prose-rcn mt-3">
            Prefer email or a call? Use the details below, or send a message and we'll get back to
            you.
          </p>

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="flex items-center gap-4 rounded-2xl border border-forest-100 bg-white p-4 shadow-soft transition-shadow hover:shadow-lift"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                  <Icon name="mail" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Email
                  </span>
                  <span className="font-semibold text-ink">{site.contact.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="flex items-center gap-4 rounded-2xl border border-forest-100 bg-white p-4 shadow-soft transition-shadow hover:shadow-lift"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                  <Icon name="phone" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Phone
                  </span>
                  <span className="font-semibold text-ink">{site.contact.phone}</span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-4 rounded-2xl border border-forest-100 bg-white p-4 shadow-soft">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                <Icon name="pin" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                  Location
                </span>
                <span className="font-semibold text-ink">{site.contact.address}</span>
              </span>
            </li>
          </ul>

          <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-forest-600">
            Follow the movement
          </h3>
          <ul className="mt-4 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} — ${s.handle}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-200 text-forest-700 transition-colors hover:border-forest-400 hover:bg-forest-100"
                >
                  <Icon name={s.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-4xl border border-forest-100 bg-white p-6 shadow-soft sm:p-8"
          >
            <h2 className="text-2xl font-semibold">Send us a message</h2>

            {/* Honeypot (visually hidden, not announced) */}
            <div className="sr-only-focusable" aria-hidden="true">
              <label htmlFor="company">Company (leave blank)</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="mt-6 grid gap-5">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-ink">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={fieldClass('name')}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-sm text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-semibold text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={fieldClass('email')}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-sm text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="text-sm font-semibold text-ink">
                  Subject <span className="font-normal text-ink-muted">(optional)</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={fieldClass('subject')}
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-semibold text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={fieldClass('message')}
                  placeholder="Tell us a little about your idea, question or how you'd like to get involved."
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-sm text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending…' : 'Send message'}
                {status !== 'submitting' && <Icon name="arrow-right" size={18} />}
              </button>

              {/* Live status region for assistive tech */}
              <p aria-live="polite" className="min-h-[1.25rem] text-sm">
                {status === 'success' && (
                  <span className="font-semibold text-forest-700">
                    Thank you — your message has been received. We'll be in touch soon.
                  </span>
                )}
                {status === 'error' && (
                  <span className="font-semibold text-red-600">
                    Something went wrong. Please email us at {site.contact.email}.
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </section>
    </>
  )
}
