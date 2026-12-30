// ---------------------------------------------------------------------------
// The three client segments. `cover` links a row to its page in covers.js.
// Have an advisor review the wording before launch.
// ---------------------------------------------------------------------------

export const services = {
  nri: {
    slug: 'nri',
    icon: 'globe',
    image: '/images/covers/nri.webp',
    imagePosition: '22% 50%',
    title: 'NRI insurance',
    short: 'For Indians living abroad',
    tagline: 'Look after your parents, home and savings in India from wherever you live.',
    intro:
      'Living abroad doesn’t end your responsibilities in India. We arrange health, life, property and savings plans for you and your family back home, and handle the paperwork and claims on this side.',
    coverage: [
      { name: 'Health insurance for family in India', cover: 'health', desc: 'Cashless hospital treatment for your parents and dependants while you’re overseas.' },
      { name: 'Term and life insurance', cover: 'life', desc: 'Term and life plans from insurers that accept NRI applications.' },
      { name: 'Home and property', cover: 'fire', desc: 'Protection for the house or flat you own in India against fire, theft and natural calamity.' },
      { name: 'Savings and pension plans', cover: 'retirement', desc: 'ULIPs, guaranteed-return and pension plans that build savings in rupees.' },
      { name: 'Travel and overseas medical', cover: 'travel', desc: 'Cover for trips home, and for parents who come to visit you.' },
      { name: 'The car you left in India', cover: 'motor', desc: 'Insured and renewed on time without you being there.' },
    ],
    why: [
      'We manage documents, KYC and claims remotely. You sign digitally.',
      'We explain how premiums can be paid from an NRE or NRO account.',
      'One relationship manager looks after all your policies in India.',
      'We reply on WhatsApp and email, and agree call times that suit your day.',
    ],
    faqs: [
      {
        q: 'Can I buy insurance in India while living abroad?',
        a: 'Yes. Many Indian insurers let NRIs buy health, life and general insurance. We help you choose one that accepts NRI applications and handle the process from start to finish.',
      },
      {
        q: 'How do I pay premiums?',
        a: 'From your NRE or NRO account, or through a family member who lives in India. We can help you set up auto-renewal so the policy doesn’t lapse.',
      },
      {
        q: 'Who handles a claim when I’m not in India?',
        a: 'We do. Your relationship manager gathers the documents, speaks to the hospital and insurer, and keeps you updated.',
      },
    ],
  },

  retail: {
    slug: 'retail',
    icon: 'users',
    image: '/images/covers/health.webp',
    title: 'Personal and family insurance',
    short: 'For individuals and families',
    tagline: 'The right cover for your household, explained without jargon.',
    intro:
      'From your first health policy to insuring your home and car, we compare insurers and explain the differences, so you pay only for what you need.',
    coverage: [
      { name: 'Health insurance', cover: 'health', desc: 'Individual, family floater and senior-citizen plans.' },
      { name: 'Critical illness', cover: 'critical-illness', desc: 'A lump sum on diagnosis of a listed serious illness.' },
      { name: 'Life and term insurance', cover: 'life', desc: 'Term cover and savings-linked life plans.' },
      { name: 'MWP Act life cover', cover: 'mwp-act', desc: 'A payout held for your wife and children.' },
      { name: 'Motor insurance', cover: 'motor', desc: 'Cars, two-wheelers and commercial vehicles.' },
      { name: 'Home, fire and property', cover: 'fire', desc: 'Your house and its contents.' },
      { name: 'Travel insurance', cover: 'travel', desc: 'Trips within India and abroad.' },
      { name: 'Child education planning', cover: 'child-education', desc: 'A fund that’s ready when college starts.' },
      { name: 'Retirement plans', cover: 'retirement', desc: 'Income for the years after work.' },
      { name: 'Personal accident', desc: 'Protection if an accident leaves you injured or disabled.' },
    ],
    why: [
      'We compare insurers instead of selling one brand.',
      'We help when you claim, not only when you buy.',
      'We remind you before a policy is due for renewal.',
      'One advisor knows your whole family’s cover.',
    ],
    faqs: [
      {
        q: 'How do I choose the right health cover?',
        a: 'We look at your family size, ages, medical history and budget, then shortlist plans and explain what you gain and give up with each.',
      },
      {
        q: 'Do you help with claims?',
        a: 'Yes. Claims support is part of what we do. We guide you through the documents and follow up with the insurer until the claim is settled.',
      },
    ],
  },

  corporate: {
    slug: 'corporate',
    icon: 'building',
    image: '/images/covers/business.webp',
    title: 'Business insurance programmes',
    short: 'For companies of every size',
    tagline: 'Cover for your people, premises and liabilities as you grow.',
    intro:
      'We design insurance for whole businesses, from group health for your team to property, liability and project cover. We weigh the premium against the real risk, and stay on call when you need to claim.',
    coverage: [
      { name: 'Business insurance', cover: 'business', desc: 'Premises, stock and liability in one package.' },
      { name: 'Property and fire', cover: 'fire', desc: 'Buildings, plant, machinery and stock.' },
      { name: 'Liability insurance', cover: 'liability', desc: 'Public, product and professional liability.' },
      { name: 'Cyber insurance', cover: 'cyber', desc: 'Data breaches, attacks and recovery.' },
      { name: 'Marine and transit', cover: 'marine', desc: 'Goods moving by road, sea and air.' },
      { name: 'Group health', desc: 'Health benefits that help you hire and keep good people.' },
      { name: 'Group term life', desc: 'Life cover for your workforce.' },
      { name: 'Workmen’s compensation', desc: 'Statutory cover for injury at work.' },
    ],
    why: [
      'We size each programme to your industry and risks.',
      'A dedicated team handles renewals and policy changes.',
      'Claims support helps you get back to work.',
      'We review your risks every year as the business changes.',
    ],
    faqs: [
      {
        q: 'What size of business do you work with?',
        a: 'From small firms to mid-sized companies. We scale the programme to your headcount, assets and risks.',
      },
      {
        q: 'Can you set up health insurance for my employees?',
        a: 'Yes. We design group health cover with the right sum insured, family definitions and add-ons, then manage enrolment and claims.',
      },
    ],
  },
}

export const serviceList = [services.nri, services.retail, services.corporate]
