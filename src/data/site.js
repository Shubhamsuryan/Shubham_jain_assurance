// ---------------------------------------------------------------------------
// Company details used across the site.
// Anything left as '' is hidden on the site until you fill it in.
// ---------------------------------------------------------------------------

export const site = {
  name: 'JainAssure',
  legalName: 'Jain Assure',
  foundedYear: 1984,

  // From the previous live site (jainassure.com).
  // Confirm that this mobile number is WhatsApp-enabled.
  phone: '+91 95013 67207',
  phoneHref: 'tel:+919501367207',
  whatsappHref: 'https://wa.me/919501367207',
  email: 'puneet@jainassure.com',
  emailHref: 'mailto:puneet@jainassure.com',
  address: 'Villa No. 67, Villa Anandam, Ghaziabad 201001',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=Villa+Anandam+Ghaziabad+201001',

  // Office hours in India (IST, 24-hour). The cover finder and the NRI table
  // convert these to the visitor's own time. days: 0 = Sunday … 6 = Saturday.
  hours: { open: [9, 30], close: [18, 30], days: [1, 2, 3, 4, 5, 6] },
  hoursLabel: 'Monday to Saturday, 9:30 am to 6:30 pm IST',

  // Google Business Profile → Ask for reviews.
  googleReviewUrl: '',

  social: { linkedin: '', facebook: '', instagram: '' },
}

// WhatsApp link with the message already typed.
export const whatsappLink = (message) =>
  `${site.whatsappHref}?text=${encodeURIComponent(message)}`

// Where clients live. `tz` drives the office-hours conversion.
export const places = [
  { id: 'india', label: 'India', city: 'Ghaziabad', tz: 'Asia/Kolkata' },
  { id: 'uae', label: 'the UAE', city: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'saudi', label: 'Saudi Arabia', city: 'Riyadh', tz: 'Asia/Riyadh' },
  { id: 'uk', label: 'the UK', city: 'London', tz: 'Europe/London' },
  { id: 'us-east', label: 'the eastern US', city: 'New York', tz: 'America/New_York' },
  { id: 'us-west', label: 'the western US', city: 'San Francisco', tz: 'America/Los_Angeles' },
  { id: 'canada', label: 'Canada', city: 'Toronto', tz: 'America/Toronto' },
  { id: 'singapore', label: 'Singapore', city: 'Singapore', tz: 'Asia/Singapore' },
  { id: 'australia', label: 'Australia', city: 'Sydney', tz: 'Australia/Sydney' },
]

// The list of covers sits in front of these in the header.
export const nav = [
  { label: 'For NRIs', to: '/services/nri' },
  { label: 'About', to: '/about' },
  { label: 'Awards', to: '/awards' },
  { label: 'Contact', to: '/contact' },
]
