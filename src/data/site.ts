/**
 * Central content + configuration for Radical Change Network.
 * Kept in one place so copy, contact details and links stay consistent
 * across pages and structured data.
 */

export const site = {
  name: 'Radical Change Network',
  shortName: 'RCN',
  tagline: 'Championing behaviour change; promoting alternatives',
  url: 'https://radicalchangenetwork.org',
  founded: 2018,
  description:
    'Radical Change Network is a non-profit developing practical, lasting solutions to sanitation and climate change in Africa — tackling the plastic-waste crisis through behaviour change, alternatives, policy and innovation.',
  contact: {
    email: 'info@radicalchangenetwork.org',
    phone: '+233 (054) 955-7194',
    phoneHref: '+233549557194',
    address: 'Atomic, Accra — Ghana',
  },
  campaign: {
    name: "Let's Go Paper Again",
    blurb:
      'Our flagship movement encouraging people and businesses to choose paper and other eco-friendly alternatives over problematic single-use plastics.',
  },
} as const

export type NavItem = { label: string; to: string }

export const nav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Contact', to: '/contact' },
]

export const socials = [
  {
    label: 'LinkedIn',
    handle: 'Radical Change Network',
    href: 'https://www.linkedin.com/company/radical-change-network',
    icon: 'linkedin' as const,
  },
  {
    label: 'Twitter / X',
    handle: "Let's Go Paper Again",
    href: 'https://twitter.com/letsgopaperagain',
    icon: 'twitter' as const,
  },
  {
    label: 'Facebook',
    handle: "Let's Go Paper Again",
    href: 'https://www.facebook.com/letsgopaperagain',
    icon: 'facebook' as const,
  },
]

/** Impact stats used on the home page. */
export const stats = [
  { value: '2018', label: 'Championing change since' },
  { value: '4', label: 'Pillars of action' },
  { value: 'Pan-African', label: 'Scope of impact' },
  { value: '100%', label: 'Non-profit mission' },
]

/** The four programme pillars. `icon` maps to <Icon /> names. */
export const pillars = [
  {
    id: 'innovation',
    icon: 'lightbulb' as const,
    title: 'Innovation & Technology',
    summary:
      'Turning problematic plastics into valuable products through research and development.',
    detail:
      'We develop and test new methods to repurpose problematic and single-use plastics into materials for construction, textiles and other industrial applications — creating value where waste once accumulated.',
  },
  {
    id: 'policy',
    icon: 'scale' as const,
    title: 'Policy & Advocacy',
    summary:
      'Working with policy makers to regulate plastic production, use and disposal.',
    detail:
      'We advocate for stringent, well-enforced regulations on problematic plastics, and engage governments and stakeholders to invest in modern waste-management infrastructure across the continent.',
  },
  {
    id: 'awareness',
    icon: 'megaphone' as const,
    title: 'Public Awareness',
    summary:
      'Educating citizens on the impacts of plastic waste and healthier alternatives.',
    detail:
      'Our campaigns — including "Let\'s Go Paper Again" — educate citizens about the environmental and health impacts of plastic waste and promote repurposing and sustainable everyday practices.',
  },
  {
    id: 'collaboration',
    icon: 'network' as const,
    title: 'Stakeholder Collaboration',
    summary:
      'Building a network across the entire plastic value chain.',
    detail:
      'We convene stakeholders — communities, businesses, recyclers, researchers and governments — into a network that promotes sustainable practices at local, national and international levels.',
  },
]

/** Objectives listed on the About page. */
export const objectives = [
  'Advocate for stringent policies and regulations to limit the production and use of problematic plastics.',
  'Create a network of stakeholders across the plastic value chain to promote sustainable practices.',
  'Increase public awareness about the environmental and health impacts of plastic pollution.',
  'Encourage the development and adoption of alternative materials and recycling technologies.',
]

/** The problem framing on the About page. */
export const approach = [
  {
    step: '01',
    title: 'Understand behaviour',
    body: 'Lasting change starts with people. We study the habits and incentives that drive plastic use so our interventions address root causes, not just symptoms.',
  },
  {
    step: '02',
    title: 'Promote alternatives',
    body: 'We champion accessible, eco-friendly substitutes — from paper to repurposed materials — and support their development and distribution.',
  },
  {
    step: '03',
    title: 'Shape policy',
    body: 'We partner with decision-makers to enact and enforce regulations and to invest in the infrastructure that makes sustainable choices the default.',
  },
  {
    step: '04',
    title: 'Scale together',
    body: 'We collaborate across the value chain and across borders, turning isolated wins into a continent-wide movement.',
  },
]
