// ---------------------------------------------------------------------------
// Chatbot knowledge base + reply engine.
//
// ⚠️  DUMMY / HARDCODED for now. Every answer below is derived from the
// existing site content (services, contact details, trust stats). When the
// real backend is ready, you only need to replace the body of `getBotReply()`
// with a `fetch()` call — the ChatBot component already treats it as async,
// so nothing in the UI has to change. See the clearly marked block at the
// bottom of this file.
// ---------------------------------------------------------------------------

import { site } from './site.js'
import { serviceList } from './services.js'

// The friendly identity of the assistant.
export const BOT = {
  name: 'Ira',
  role: `${site.name} Assistant`,
  greeting:
    `Hi, I'm Ira — your ${site.name} assistant. 👋\n` +
    `I can help you with insurance for NRIs, families and businesses, or connect you with our team. What can I help you with today?`,
  // Shown as tappable chips under the greeting.
  quickReplies: [
    'NRI Insurance',
    'Retail / Family cover',
    'Corporate Insurance',
    'Talk to a human',
  ],
  // Small print under the composer.
  disclaimer: 'Automated assistant · responses are for guidance only',
}

// --- Helpers ---------------------------------------------------------------

const has = (text, ...words) => words.some((w) => text.includes(w))

const servicesSummary = () =>
  serviceList
    .map((s) => `${s.icon}  *${s.title}* — ${s.short}`)
    .join('\n')

const contactBlock = () =>
  `📞  Call: ${site.phone}\n` +
  `💬  WhatsApp: ${site.whatsapp}\n` +
  `✉️  Email: ${site.email}\n` +
  `📍  ${site.address}`

// --- Canned answers, keyed to intent --------------------------------------
// Each entry: { match(text) -> bool, reply, suggestions? }

const INTENTS = [
  {
    id: 'greeting',
    match: (t) => has(t, 'hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening'),
    reply: () => `Hello! 😊 How can I help you today?`,
    suggestions: ['NRI Insurance', 'Retail / Family cover', 'Corporate Insurance', 'Contact'],
  },
  {
    id: 'nri',
    match: (t) => has(t, 'nri', 'abroad', 'overseas', 'foreign', 'non-resident', 'non resident', 'dubai', 'gulf', 'uk', 'usa'),
    reply: () => {
      const s = serviceList.find((x) => x.slug === 'nri')
      return (
        `🌏  *NRI Insurance* — ${s.tagline}\n\n` +
        `We help Non-Resident Indians cover health, life, property and investments back home, and we handle paperwork & claims across time zones. Popular covers:\n` +
        s.coverage.slice(0, 4).map((c) => `• ${c.name}`).join('\n') +
        `\n\nWould you like a callback, or details on a specific cover?`
      )
    },
    suggestions: ['NRI Health Insurance', 'How are premiums paid?', 'Request a callback'],
  },
  {
    id: 'retail',
    match: (t) => has(t, 'retail', 'family', 'personal', 'individual', 'health insurance', 'mediclaim', 'term', 'life insurance', 'motor', 'car', 'home insurance', 'travel'),
    reply: () => {
      const s = serviceList.find((x) => x.slug === 'retail')
      return (
        `👨‍👩‍👧  *Retail Insurance* — ${s.tagline}\n\n` +
        `Everyday protection for individuals & families. We compare across insurers so you only pay for what you need:\n` +
        s.coverage.slice(0, 5).map((c) => `• ${c.name}`).join('\n') +
        `\n…and more. Want help choosing the right plan?`
      )
    },
    suggestions: ['Compare health plans', 'Request a callback', 'Talk to a human'],
  },
  {
    id: 'corporate',
    match: (t) => has(t, 'corporate', 'business', 'company', 'employee', 'group health', 'group', 'sme', 'liability', 'cyber', 'marine', 'workmen'),
    reply: () => {
      const s = serviceList.find((x) => x.slug === 'corporate')
      return (
        `🏢  *Corporate Insurance* — ${s.tagline}\n\n` +
        `Risk cover for businesses of every size — from group health to property, liability and project cover:\n` +
        s.coverage.slice(0, 5).map((c) => `• ${c.name}`).join('\n') +
        `\n\nTell me your team size or industry and we'll shape a programme for you.`
      )
    },
    suggestions: ['Group health for my team', 'Request a callback', 'Talk to a human'],
  },
  {
    id: 'services',
    match: (t) => has(t, 'service', 'cover', 'coverage', 'what do you', 'what can you', 'policies', 'products', 'options'),
    reply: () =>
      `We offer three main segments:\n\n${servicesSummary()}\n\nWhich one would you like to explore?`,
    suggestions: ['NRI Insurance', 'Retail / Family cover', 'Corporate Insurance'],
  },
  {
    id: 'claims',
    match: (t) => has(t, 'claim', 'hospital', 'settle', 'reimburse', 'cashless'),
    reply: () =>
      `🤝  *Claims support is included.* Your relationship manager coordinates documents, insurer approval and hospital liaison — even if you're abroad. We follow up until settlement.\n\nIs this for an existing policy? I can connect you with our claims team.`,
    suggestions: ['Request a callback', 'Talk to a human'],
  },
  {
    id: 'premium',
    match: (t) => has(t, 'premium', 'pay', 'payment', 'cost', 'price', 'quote', 'how much', 'nre', 'nro'),
    reply: () =>
      `Premiums depend on your age, cover and insurer. For NRIs, premiums can be paid from your NRE/NRO account or by a family member in India, and we set up auto-renewal so nothing lapses.\n\nShare a few details and we'll prepare a tailored quote — want a callback?`,
    suggestions: ['Request a callback', 'NRI Insurance', 'Talk to a human'],
  },
  {
    id: 'contact',
    match: (t) => has(t, 'contact', 'phone', 'call', 'number', 'email', 'reach', 'address', 'office', 'location', 'whatsapp'),
    reply: () => `Here's how to reach us:\n\n${contactBlock()}`,
    suggestions: ['Request a callback', 'Services'],
  },
  {
    id: 'hours',
    match: (t) => has(t, 'hour', 'open', 'timing', 'available', 'when', '24/7', 'weekend'),
    reply: () =>
      `We offer *24/7 claims & renewal support*, and for NRIs we align to your time zone over WhatsApp and email. For a conversation with an advisor, leave your number and a good time to call.`,
    suggestions: ['Request a callback', 'Contact'],
  },
  {
    id: 'about',
    match: (t) => has(t, 'about', 'who are', 'trust', 'experience', 'year', 'history', 'reliable', 'why you'),
    reply: () =>
      `${site.name} has provided insurance families can trust since ${site.foundedYear} — that's *${site.yearsOfService}+ years*, 10,000+ policies serviced and 3 generations of families insured. Unbiased advice, and real help at claim time. 🛡️`,
    suggestions: ['Services', 'Talk to a human'],
  },
  {
    id: 'callback',
    match: (t) => has(t, 'callback', 'call back', 'call me', 'human', 'agent', 'advisor', 'representative', 'talk to', 'speak'),
    reply: () =>
      `Of course — our team will be glad to help personally. 🙌\n\nThe quickest way:\n${contactBlock()}\n\nOr share your name & number here and an advisor will reach out. (Live handoff is coming soon.)`,
    suggestions: ['Services', 'Contact'],
  },
  {
    id: 'thanks',
    match: (t) => has(t, 'thank', 'thanks', 'great', 'awesome', 'ok', 'okay', 'cool'),
    reply: () => `You're welcome! 😊 Is there anything else I can help you with?`,
    suggestions: ['Services', 'Contact', 'Talk to a human'],
  },
]

const FALLBACK = {
  reply: () =>
    `I want to make sure you get the right answer. I can help with *NRI*, *Retail/Family* and *Corporate* insurance, claims, premiums and contact details.\n\nYou can also reach our team directly:\n${contactBlock()}`,
  suggestions: ['NRI Insurance', 'Retail / Family cover', 'Corporate Insurance', 'Talk to a human'],
}

// ===========================================================================
// 🔌  REPLACE THIS FUNCTION WHEN THE REAL BACKEND IS READY.
//
// Keep the same signature — `async (message, history) => ({ text, suggestions })`
// — and the ChatBot UI will work unchanged. For the real API it becomes, e.g.:
//
//   const res = await fetch('/api/chat', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ message, history }),
//   })
//   const data = await res.json()
//   return { text: data.reply, suggestions: data.suggestions ?? [] }
// ===========================================================================
export async function getBotReply(message /* , history */) {
  // Simulate network latency so the typing animation feels real.
  await new Promise((r) => setTimeout(r, 650 + Math.random() * 600))

  const text = (message || '').toLowerCase().trim()
  const intent = INTENTS.find((i) => i.match(text)) || FALLBACK

  return {
    text: typeof intent.reply === 'function' ? intent.reply() : intent.reply,
    suggestions: intent.suggestions || FALLBACK.suggestions,
  }
}
