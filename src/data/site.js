// ---------------------------------------------------------------------------
// Central company configuration.
// NOTE: Values marked PLACEHOLDER are realistic samples — replace with the
// real JainAssure details before launch.
// ---------------------------------------------------------------------------

export const site = {
  name: 'JainAssure',
  legalName: 'JainAssure Insurance Services',
  tagline: 'Insurance you can trust — since 1984.',
  foundedYear: 1984,
  yearsOfService: new Date().getFullYear() - 1984,

  // Real details sourced from the current live site (jainassure.com).
  // NOTE: confirm the WhatsApp number — the live site lists no WhatsApp, so we
  // default it to the published mobile; verify it is WhatsApp-enabled.
  phone: '+91 95013-67207',
  phoneHref: 'tel:+919501367207',
  whatsapp: '+91 95013-67207',
  whatsappHref: 'https://wa.me/919501367207',
  email: 'puneet@jainassure.com',
  emailHref: 'mailto:puneet@jainassure.com',
  address: 'Villa No-67, Villa Anandam, Ghaziabad – 201001',

  // PLACEHOLDER — paste the real Google review short link here.
  // Generate it from your Google Business Profile → Ask for reviews.
  googleReviewUrl: 'https://g.page/r/PLACEHOLDER_REVIEW_LINK/review',

  // PLACEHOLDER — Google Maps embed URL (Share → Embed a map → copy src)
  mapEmbedUrl: '',

  social: {
    linkedin: 'https://www.linkedin.com/company/PLACEHOLDER-jainassure',
    facebook: 'https://www.facebook.com/PLACEHOLDER.jainassure',
    instagram: 'https://www.instagram.com/PLACEHOLDER_jainassure',
  },
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'NRI Insurance', to: '/services/nri', featured: true },
      { label: 'Retail Insurance', to: '/services/retail' },
      { label: 'Corporate Insurance', to: '/services/corporate' },
    ],
  },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
]

export const trustStats = [
  { value: '40+', label: 'Years of trusted service', icon: 'award' },
  { value: '10,000+', label: 'Policies serviced', icon: 'document' },
  { value: '3', label: 'Generations of families insured', icon: 'users' },
  { value: '24/7', label: 'Claims & renewal support', icon: 'headset' },
]
