// ---------------------------------------------------------------------------
// Service segments. `nri` is the primary growth focus and is featured first.
// Content is realistic placeholder copy — replace with approved copy at launch.
// ---------------------------------------------------------------------------

export const services = {
  nri: {
    slug: 'nri',
    featured: true,
    icon: '🌏',
    title: 'NRI Insurance Services',
    short: 'Specialised cover for Non-Resident Indians',
    tagline: 'Protect your family and assets in India — from anywhere in the world.',
    intro:
      'Living abroad shouldn’t mean leaving your responsibilities in India unprotected. JainAssure helps NRIs secure health, life, property and investment-linked cover for themselves and their families back home, with paperwork and claims we handle on your behalf across time zones.',
    coverage: [
      {
        name: 'NRI Health Insurance',
        desc: 'Cashless hospitalisation in India for your parents and dependents, with plans that stay active while you are overseas.',
      },
      {
        name: 'NRI Term & Life Insurance',
        desc: 'High-value term and life plans structured for NRI income and repatriation rules.',
      },
      {
        name: 'Property & Home Insurance',
        desc: 'Protect the home, flat or land you own in India against fire, theft and natural calamity.',
      },
      {
        name: 'Investment-Linked Plans',
        desc: 'ULIPs, guaranteed-return and pension plans that build an India corpus in INR.',
      },
      {
        name: 'Travel & Overseas Mediclaim',
        desc: 'Cover for trips back home and for visiting family travelling abroad.',
      },
      {
        name: 'Vehicle Insurance',
        desc: 'Keep the car you left in India insured and renewed without being present.',
      },
    ],
    why: [
      'We manage documentation, KYC and claims remotely — you sign digitally.',
      'Guidance on repatriation, tax and NRE/NRO-compliant premium payment.',
      'A single relationship manager across all your India policies.',
      'Support aligned to your time zone over WhatsApp and email.',
    ],
    faqs: [
      {
        q: 'Can I buy insurance in India while living abroad?',
        a: 'Yes. Most Indian insurers allow NRIs to purchase health, life and general insurance. We help you choose insurers that accept NRI applications and handle the process end to end.',
      },
      {
        q: 'How are premiums paid?',
        a: 'Premiums can be paid from your NRE/NRO account or by an India-resident family member. We set up auto-renewal so nothing lapses.',
      },
      {
        q: 'Who handles a claim when I’m not in India?',
        a: 'We do. Your relationship manager coordinates documentation, hospital/insurer liaison and follow-up on your behalf.',
      },
    ],
  },

  retail: {
    slug: 'retail',
    featured: false,
    icon: '👨‍👩‍👧',
    title: 'Retail Insurance',
    short: 'Protection for individuals & families',
    tagline: 'Everyday protection for the people and things you love.',
    intro:
      'From your first health policy to insuring your home and car, JainAssure helps individuals and families choose the right cover without the jargon. We compare options across insurers so you only pay for what you actually need.',
    coverage: [
      { name: 'Health Insurance', desc: 'Individual, family floater and senior-citizen mediclaim plans.' },
      { name: 'Life & Term Insurance', desc: 'Affordable term cover and savings-linked life plans.' },
      { name: 'Motor Insurance', desc: 'Car, two-wheeler and commercial vehicle policies with fast renewal.' },
      { name: 'Home Insurance', desc: 'Protect your house and contents against fire, theft and disaster.' },
      { name: 'Travel Insurance', desc: 'Domestic and international travel cover for every trip.' },
      { name: 'Personal Accident', desc: 'Income protection against accidental injury and disability.' },
      { name: 'Critical Illness', desc: 'A lump-sum payout on diagnosis of a covered serious illness.' },
      { name: 'Child Education Planning', desc: 'Savings-linked plans that secure your child’s future education.' },
      { name: 'Retirement & Pension Plans', desc: 'Build a reliable income for your retirement years.' },
      { name: 'MWP Act Life Cover', desc: 'Life insurance structured under the Married Women’s Property Act to protect your family’s claim.' },
    ],
    why: [
      'Unbiased advice — we compare across insurers, not sell one brand.',
      'Help at claim time, not just at the point of sale.',
      'Reminders so your policies never lapse.',
      'One advisor for your whole family’s cover.',
    ],
    faqs: [
      {
        q: 'How do I choose the right health cover?',
        a: 'We assess your family size, age, medical history and budget, then shortlist plans and explain the trade-offs in plain language.',
      },
      {
        q: 'Do you help at claim time?',
        a: 'Yes — claims support is included. We guide you through documentation and follow up with the insurer until settlement.',
      },
    ],
  },

  corporate: {
    slug: 'corporate',
    featured: false,
    icon: '🏢',
    title: 'Corporate Insurance',
    short: 'Risk cover for businesses of every size',
    tagline: 'Protect your people, assets and liabilities as you grow.',
    intro:
      'JainAssure designs insurance programmes for businesses — from group health for your team to property, liability and project-specific cover. We help you balance premium cost against real risk, and we stay on call when a claim arises.',
    coverage: [
      { name: 'Group Health & Mediclaim', desc: 'Employee health benefits that help you attract and retain talent.' },
      { name: 'Group Term Life', desc: 'Life cover for your workforce as part of their benefits package.' },
      { name: 'Property & Fire Insurance', desc: 'Protect premises, plant, machinery and stock.' },
      { name: 'Liability Insurance', desc: 'Public, product and professional indemnity cover.' },
      { name: 'Marine & Transit', desc: 'Cover for goods in transit by road, sea and air.' },
      { name: 'Cyber Insurance', desc: 'Protection against data breaches, cyber-attacks and digital liability.' },
      { name: 'Business Insurance', desc: 'Packaged cover for small and growing businesses — premises, stock and liability in one.' },
      { name: 'Workmen Compensation', desc: 'Statutory cover for workplace injury and liability.' },
    ],
    why: [
      'Programmes sized to your industry and risk profile.',
      'Dedicated servicing team for renewals and endorsements.',
      'Claims assistance that keeps your operations running.',
      'Annual risk review as your business changes.',
    ],
    faqs: [
      {
        q: 'What size of business do you work with?',
        a: 'From small firms to mid-sized enterprises. We scale the programme to your headcount, assets and exposure.',
      },
      {
        q: 'Can you structure employee group health?',
        a: 'Yes. We design group mediclaim with the right sum insured, family definitions and add-ons, and manage enrolment and claims.',
      },
    ],
  },
}

export const serviceList = [services.nri, services.retail, services.corporate]
