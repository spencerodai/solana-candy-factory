import { motion, useReducedMotion } from 'framer-motion'
import { Icon } from './Icon'

type Props = {
  eyebrow: string
  title: string
  lead?: string
}

/** Consistent hero header for interior pages. */
export function PageHeader({ eyebrow, title, lead }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden border-b border-forest-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-forest-100/70 to-forest-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-forest-200/40 blur-3xl"
      />
      <div className="container-page py-16 md:py-20">
        <motion.p
          className="eyebrow"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Icon name="leaf" size={16} /> {eyebrow}
        </motion.p>
        <motion.h1
          className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-5xl"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            className="prose-rcn mt-6 max-w-2xl"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {lead}
          </motion.p>
        )}
      </div>
    </section>
  )
}
