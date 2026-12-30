// ---------------------------------------------------------------------------
// Chat assistant: answers built from the site's own content.
//
// There is no backend yet. When there is one, replace the body of
// `getBotReply()` at the bottom with a `fetch()` call. The ChatBot component
// already treats it as async, so the UI doesn't change.
// ---------------------------------------------------------------------------

import { site } from './site.js'
import { covers } from './covers.js'
import { services, serviceList } from './services.js'

export const BOT = {
  name: 'Ira',
  role: 'Automated assistant',
  greeting:
    'Hi, I’m Ira, JainAssure’s automated assistant. I can explain the insurance we arrange, or tell you how to reach the team. What would you like to know?',
  quickReplies: ['Health insurance', 'Insurance for NRIs', 'Business insurance', 'Talk to a person'],
  disclaimer: 'Automated answers for general guidance only',
}

const contactBlock = () =>
  `Call or WhatsApp: ${site.phone}\nEmail: ${site.email}\nHours: ${site.hoursLabel}`

const bullets = (items) => items.map((i) => `• ${i}`).join('\n')

const coverReply = (slug) => () => {
  const c = covers.find((x) => x.slug === slug)
  return `*${c.name}*\n${c.summary}\n\nIt can cover:\n${bullets(c.covers.map((x) => x.t))}\n\nCheck first: ${c.checks[0].toLowerCase()}.`
}

const segmentReply = (slug) => () => {
  const s = services[slug]
  return `*${s.title}*\n${s.intro}\n\nWe arrange:\n${bullets(s.coverage.slice(0, 6).map((c) => c.name))}`
}

const NEXT = ['Request a call back', 'How do claims work?', 'All insurance']

// Checked in order, so specific topics come before general ones. Each word
// matches from the start of a word: 'claim' matches 'claims', and 'hi' has a
// trailing $ so it doesn't match 'hire' or 'child'.
const INTENTS = [
  { words: ['call back', 'callback', 'call me', 'human', 'person$', 'someone', 'agent', 'advisor', 'talk to', 'speak'],
    reply: () => `You can reach the team directly:\n\n${contactBlock()}\n\nOr leave your number on the Contact page and we’ll call you.`,
    suggestions: ['All insurance', 'How do claims work?'] },
  { words: ['claim', 'settle', 'reimburse'],
    reply: () => '*We help you claim.* Tell us what happened, and we’ll tell you which documents the insurer needs, help you prepare them and follow up until it’s settled. For an existing claim, please call or WhatsApp the team.',
    suggestions: ['Talk to a person', 'All insurance'] },
  { words: ['premium', 'pay$', 'payment', 'cost', 'price', 'quote', 'how much', 'nre$', 'nro$'],
    reply: () => 'Premiums depend on your age, the cover and the insurer, so we compare a few for you. If you live abroad, you can pay from an NRE or NRO account, or through family in India.',
    suggestions: ['Request a call back', 'Insurance for NRIs'] },
  { words: ['nri', 'abroad', 'overseas', 'foreign', 'non-resident', 'non resident', 'dubai', 'gulf', 'uk$', 'usa$'], reply: segmentReply('nri') },
  { words: ['critical', 'cancer', 'stroke', 'heart attack'], reply: coverReply('critical-illness') },
  { words: ['group', 'employee', 'corporate', 'company', 'sme$', 'workmen'], reply: segmentReply('corporate') },
  { words: ['mwp', 'married wom', 'creditor'], reply: coverReply('mwp-act') },
  { words: ['cyber', 'hack', 'data breach', 'phishing'], reply: coverReply('cyber') },
  { words: ['marine', 'cargo', 'ship', 'transit', 'freight'], reply: coverReply('marine') },
  { words: ['liability', 'lawsuit'], reply: coverReply('liability') },
  { words: ['business'], reply: coverReply('business') },
  { words: ['education', 'child', 'college'], reply: coverReply('child-education') },
  { words: ['retire', 'pension'], reply: coverReply('retirement') },
  { words: ['travel', 'trip', 'flight', 'baggage'], reply: coverReply('travel') },
  { words: ['motor', 'car$', 'cars$', 'bike', 'vehicle', 'two-wheeler'], reply: coverReply('motor') },
  { words: ['fire', 'property', 'home insurance', 'house'], reply: coverReply('fire') },
  { words: ['health', 'mediclaim', 'hospital', 'cashless', 'parents'], reply: coverReply('health') },
  { words: ['term', 'life'], reply: coverReply('life') },
  { words: ['family', 'personal', 'individual', 'retail'], reply: segmentReply('retail') },
  { words: ['contact', 'phone', 'call', 'number', 'email', 'reach', 'address', 'office', 'location', 'whatsapp', 'hour', 'open', 'timing', 'weekend'],
    reply: () => `${contactBlock()}\nOffice: ${site.address}`,
    suggestions: ['Request a call back', 'All insurance'] },
  { words: ['about', 'who are', 'experience', 'history', 'award', 'trust'],
    reply: () => `JainAssure is a family insurance business in Ghaziabad, started in ${site.foundedYear}. We compare insurers, explain the differences and help you claim.`,
    suggestions: ['All insurance', 'Talk to a person'] },
  { words: ['insurance', 'service', 'cover', 'what do you', 'what can you', 'policies', 'policy', 'products', 'options'],
    reply: () => `We arrange:\n${bullets(covers.map((c) => c.name))}\n\nWe work with ${serviceList.length} kinds of client: NRIs, families and businesses.`,
    suggestions: ['Health insurance', 'Life insurance', 'Insurance for NRIs', 'Business insurance'] },
  { words: ['hi$', 'hello', 'hey$', 'namaste', 'good morning', 'good evening'],
    reply: () => 'Hello! What would you like to protect?',
    suggestions: BOT.quickReplies },
  { words: ['thank', 'great', 'ok$', 'okay'],
    reply: () => 'You’re welcome. Anything else you’d like to know?',
    suggestions: ['All insurance', 'Talk to a person'] },
]

for (const intent of INTENTS) {
  intent.pattern = new RegExp(`\\b(?:${intent.words.map((w) => w.replace(/\$$/, '\\b')).join('|')})`, 'i')
}

const FALLBACK = {
  reply: () => `I don’t have an answer for that. The team will:\n\n${contactBlock()}`,
  suggestions: BOT.quickReplies,
}

// ---------------------------------------------------------------------------
// Replace this when the real backend is ready. Keep the signature:
//   async (message, history) => ({ text, suggestions })
// ---------------------------------------------------------------------------
export async function getBotReply(message /* , history */) {
  await new Promise((r) => setTimeout(r, 450))
  const intent = INTENTS.find((i) => i.pattern.test(message)) || FALLBACK
  return { text: intent.reply(), suggestions: intent.suggestions || NEXT }
}
