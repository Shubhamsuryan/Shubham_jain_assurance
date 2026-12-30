// ---------------------------------------------------------------------------
// Every cover JainAssure arranges, rewritten in plain language from the
// service pages on the previous jainassure.com site.
//   slug     → /services/:slug
//   event    → the everyday situation that makes someone look for this cover
//   covers   → what a policy of this kind typically pays for
//   checks   → what to look at before buying
//   extra    → optional extra list (exclusions, who it suits, …)
// Have an advisor review the wording before launch.
// ---------------------------------------------------------------------------

export const coverGroups = [
  {
    id: 'family',
    title: 'You and your family',
    text: 'Bills and accidents you can’t plan for.',
    image: '/images/covers/health.webp',
    segment: 'retail',
  },
  {
    id: 'future',
    title: 'Your long-term plans',
    text: 'Money that has to be there years from now.',
    image: '/images/covers/child-education.webp',
    segment: 'retail',
  },
  {
    id: 'business',
    title: 'Your business',
    text: 'People, premises, goods and data.',
    image: '/images/covers/marine.webp',
    segment: 'corporate',
  },
]

export const covers = [
  {
    slug: 'health',
    group: 'family',
    name: 'Health insurance',
    icon: 'heart-pulse',
    image: '/images/covers/health.webp',
    event: 'Someone in the family needs a hospital bed.',
    summary:
      'Health insurance pays hospital bills so a medical emergency doesn’t become a financial one. We arrange individual, family and senior-citizen plans that fit your household and budget.',
    covers: [
      { t: 'Hospital stays', d: 'Room, treatment and related costs from admission through to discharge.' },
      { t: 'Serious illness', d: 'Treatment for major conditions such as cancer, heart disease and organ transplants.' },
      { t: 'Cashless treatment', d: 'At a network hospital the insurer settles approved bills directly, so you don’t pay first and claim later.' },
      { t: 'The whole family', d: 'One family floater policy can cover you, your spouse and your children under a shared sum insured.' },
    ],
    checks: [
      'Waiting periods for conditions you already have',
      'Limits on room rent, and any share of the bill you must pay',
      'Whether the hospitals near you are in the insurer’s network',
      'Whether the sum insured matches treatment costs in your city',
    ],
  },
  {
    slug: 'critical-illness',
    group: 'family',
    name: 'Critical illness insurance',
    icon: 'activity',
    image: '/images/covers/critical-illness.webp',
    event: 'A serious diagnosis stops you working.',
    summary:
      'A critical illness plan pays a lump sum when you’re diagnosed with an illness the policy lists. You decide how to use it: treatment, loan payments or running the house while you recover.',
    covers: [
      { t: 'Cancer', d: 'Of the types and stages defined in the policy.' },
      { t: 'Heart attack', d: 'A payout that helps while you’re away from work.' },
      { t: 'Stroke', d: 'Support for long recovery and rehabilitation.' },
      { t: 'Kidney failure', d: 'Help with treatment that continues for years.' },
    ],
    checks: [
      'The full list of illnesses, and how each one is defined',
      'How long you must survive after diagnosis before the plan pays',
      'The waiting period after the policy starts',
      'How it works alongside your health insurance, which pays bills rather than a lump sum',
    ],
  },
  {
    slug: 'motor',
    group: 'family',
    name: 'Motor insurance',
    icon: 'car',
    image: '/images/covers/motor.webp',
    event: 'Your car is hit, stolen or hurts someone.',
    summary:
      'Third-party motor insurance is compulsory in India. Comprehensive cover goes further and protects your own vehicle as well. We arrange both, and remind you before renewal.',
    covers: [
      { t: 'Damage to your vehicle', d: 'Repairs after an accident, under a comprehensive policy.' },
      { t: 'Harm to other people', d: 'Your legal liability for injury or damage you cause to a third party.' },
      { t: 'Theft', d: 'Compensation if the vehicle is stolen, up to its insured value.' },
      { t: 'Cashless repairs', d: 'Work done at an authorised garage and settled with the insurer.' },
    ],
    checks: [
      'The insured declared value, which caps what you’re paid for theft or total loss',
      'Whether your no-claim bonus has been carried over',
      'Add-ons such as zero depreciation and engine cover',
      'The renewal date, because a lapsed policy leaves you uninsured on the road',
    ],
  },
  {
    slug: 'travel',
    group: 'family',
    name: 'Travel insurance',
    icon: 'plane',
    image: '/images/covers/travel.webp',
    event: 'A trip goes wrong far from home.',
    summary:
      'Travel insurance covers the costs that ruin a trip, in India or abroad: a hospital visit overseas, a cancelled flight or a bag that never arrives.',
    covers: [
      { t: 'Medical emergencies', d: 'Treatment costs while you’re away, which can be very high overseas.' },
      { t: 'Cancelled or delayed trips', d: 'Money back for covered cancellations, delays and interruptions.' },
      { t: 'Lost baggage', d: 'Compensation when belongings are lost, stolen or damaged.' },
      { t: 'Help on the ground', d: 'An assistance line to call during an emergency.' },
    ],
    checks: [
      'Whether the medical limit suits the country you’re visiting',
      'Visa rules that set a minimum level of cover',
      'How existing medical conditions are treated',
      'Whether adventure activities are included',
    ],
  },
  {
    slug: 'fire',
    group: 'family',
    name: 'Fire and property insurance',
    icon: 'flame',
    image: '/images/covers/fire.webp',
    event: 'A fire damages your home, shop or office.',
    summary:
      'Repairing or rebuilding after a fire costs more than most people can raise overnight. Fire insurance pays to repair, replace or rebuild, for homes and for business premises.',
    covers: [
      { t: 'The building and valuables', d: 'Loss of property caused by fire.' },
      { t: 'Goods and stock', d: 'Goods destroyed or damaged in a fire.' },
      { t: 'Somewhere to stay', d: 'The cost of temporary accommodation, where the policy includes it.' },
      { t: 'Electrical fires', d: 'Fire that starts from a short circuit or faulty connection.' },
    ],
    extra: {
      title: 'Usually not covered',
      items: [
        'Fire caused by war or rioting',
        'Fire following a natural calamity such as an earthquake, unless you add that cover',
        'Fire started deliberately',
        'Loss from a burglary that happens during a fire',
      ],
    },
    checks: [
      'Whether the sum insured reflects today’s rebuilding cost',
      'Which natural disasters are included and which are add-ons',
      'Whether contents and stock are covered as well as the building',
    ],
  },
  {
    slug: 'life',
    group: 'future',
    name: 'Life and term insurance',
    icon: 'umbrella',
    image: null,
    event: 'Your family depends on your income.',
    summary:
      'Term insurance pays your family a fixed amount if you die during the policy. It is usually the least expensive way to replace an income. We also arrange life plans that include savings.',
    covers: [
      { t: 'Your family’s living costs', d: 'A payout that keeps the household running.' },
      { t: 'Loans', d: 'Money to clear a home loan or business borrowing.' },
      { t: 'Bigger goals', d: 'Education and other plans that would otherwise stop.' },
      { t: 'Savings-linked plans', d: 'Life cover combined with a payout when the policy matures.' },
    ],
    checks: [
      'Whether the cover is large enough for your income and loans',
      'Whether the term lasts until your dependants can support themselves',
      'That every health and lifestyle question is answered fully, so a claim isn’t disputed later',
      'Whether the policy should be written under the MWP Act',
    ],
  },
  {
    slug: 'mwp-act',
    group: 'future',
    name: 'MWP Act life cover',
    icon: 'scale',
    image: '/images/covers/mwp-act.webp',
    event: 'You have loans, and your wife and children come first.',
    summary:
      'A life policy written under the Married Women’s Property Act, 1874 is held for your wife and children. The payout is meant for them alone, and is protected from creditors and other claims on your estate.',
    covers: [
      { t: 'Your wife', d: 'Named as a beneficiary, with a right to the money.' },
      { t: 'Your children', d: 'Named together with your wife, or on their own.' },
      { t: 'Protection from creditors', d: 'The payout is kept apart from your debts and business liabilities.' },
      { t: 'Protection from disputes', d: 'Relatives can’t claim money that’s set aside for the beneficiaries.' },
    ],
    extra: {
      title: 'Who it suits',
      items: [
        'Business owners and professionals with loans or liabilities',
        'Anyone who wants the payout kept from creditors or relatives',
      ],
    },
    checks: [
      'It has to be chosen when you buy the policy, not added later',
      'Beneficiaries generally can’t be changed once named',
      'Whether you need a trustee, for example while children are young',
    ],
  },
  {
    slug: 'child-education',
    group: 'future',
    name: 'Child education planning',
    icon: 'graduation',
    image: '/images/covers/child-education.webp',
    event: 'College fees are rising faster than your savings.',
    summary:
      'A child education plan builds a fund over the years and pays out when your child is ready for college. Many plans carry on even if something happens to you.',
    covers: [
      { t: 'A payout at the right time', d: 'A lump sum when the plan matures, timed for higher education.' },
      { t: 'Rising costs', d: 'Regular saving towards tuition, books, travel and living expenses.' },
      { t: 'A choice of investments', d: 'Equity, debt or a mix, depending on the plan and the risk you’re comfortable with.' },
      { t: 'Your child’s plan if you’re not there', d: 'Life cover that helps keep the goal on track.' },
    ],
    checks: [
      'Whether the maturity date matches the year your child starts college',
      'Which returns are guaranteed and which depend on the market',
      'Whether future premiums are waived if a parent dies',
      'Charges, and what you’d get back if you stopped early',
    ],
  },
  {
    slug: 'retirement',
    group: 'future',
    name: 'Retirement plans',
    icon: 'wallet',
    image: '/images/covers/retirement.webp',
    event: 'Your salary will stop, but your expenses won’t.',
    summary:
      'A retirement plan turns regular saving during your working years into income after them. The earlier you start, the less you need to set aside each month.',
    covers: [
      { t: 'Steady income', d: 'Regular payments after you stop working.' },
      { t: 'Your lifestyle', d: 'Enough put aside to keep living the way you do now.' },
      { t: 'Healthcare', d: 'A cushion for medical costs, which tend to grow with age.' },
      { t: 'Plans of your own', d: 'Money for travel, family or whatever you’ve been putting off.' },
    ],
    checks: [
      'When payments start and how long they last',
      'Whether your spouse keeps receiving income after you',
      'How the income holds up against inflation',
      'What you can withdraw early, and at what cost',
    ],
  },
  {
    slug: 'business',
    group: 'business',
    name: 'Business insurance',
    icon: 'briefcase',
    image: '/images/covers/business.webp',
    event: 'One bad day could close your doors.',
    summary:
      'Business insurance brings premises, stock, staff and liability cover together, so a fire, an accident or a customer’s claim doesn’t undo years of work.',
    covers: [
      { t: 'Premises, equipment and stock', d: 'Damage to the physical things your business runs on.' },
      { t: 'Claims from customers', d: 'Lawsuits, accidents and injury to visitors or clients.' },
      { t: 'Interruption', d: 'Support to keep going after an unexpected stoppage.' },
      { t: 'Injury at work', d: 'Your responsibility to employees hurt on the job.' },
    ],
    checks: [
      'Whether values are up to date for stock and machinery',
      'Every location you work from, including warehouses',
      'What your contracts or lender require you to insure',
      'New activities since the last renewal',
    ],
  },
  {
    slug: 'liability',
    group: 'business',
    name: 'Liability insurance',
    icon: 'shield-check',
    image: '/images/covers/liability.webp',
    event: 'Someone says you caused them a loss.',
    summary:
      'Liability insurance pays when you or your business are held legally responsible for injury, property damage or financial loss to someone else.',
    covers: [
      { t: 'General liability', d: 'Injury or damage to third parties during your operations.' },
      { t: 'Professional liability', d: 'Claims that your advice or service caused a loss.' },
      { t: 'Data breach', d: 'Liability when information you hold is exposed.' },
      { t: 'Personal liability', d: 'Injury or property damage you’re responsible for as an individual.' },
    ],
    checks: [
      'The limit for each claim, and for the whole year',
      'Whether legal defence costs sit inside or outside that limit',
      'Which countries’ courts the policy recognises, if you export',
      'Past work, and whether claims about it are covered',
    ],
  },
  {
    slug: 'cyber',
    group: 'business',
    name: 'Cyber insurance',
    icon: 'lock',
    image: '/images/covers/cyber.webp',
    event: 'Your customers’ data is stolen.',
    summary:
      'Cyber insurance covers the financial damage of a digital attack, and pays for the help you need to recover quickly.',
    covers: [
      { t: 'Data breaches', d: 'Costs when customer, financial or business data is exposed.' },
      { t: 'Malware and phishing', d: 'Losses from attacks on your systems and your staff.' },
      { t: 'Identity theft', d: 'Misuse of stolen personal information.' },
      { t: 'Recovery', d: 'Support to restore systems and get back to work.' },
    ],
    checks: [
      'Security measures the insurer expects you to have in place',
      'Whether payment fraud by impersonation is included',
      'How quickly you must report an incident',
      'Cover for data held by your suppliers',
    ],
  },
  {
    slug: 'marine',
    group: 'business',
    name: 'Marine and transit insurance',
    icon: 'ship',
    image: '/images/covers/marine.webp',
    event: 'Your goods are damaged on the way.',
    summary:
      'Marine insurance protects shipments and vessels against loss in transit. It suits importers, exporters and logistics companies, and can include the road and air legs of a journey.',
    covers: [
      { t: 'Cargo', d: 'Loss or damage from accidents, natural disasters or piracy.' },
      { t: 'Hull and machinery', d: 'Damage to a vessel’s structure and onboard machinery.' },
      { t: 'Freight', d: 'Freight income lost because of an insured event.' },
      { t: 'Liability', d: 'Legal liability to third parties during transport.' },
    ],
    checks: [
      'Who carries the risk at each stage under your sale terms',
      'Whether you need one policy per shipment or open cover for the year',
      'Packing and storage conditions in the policy',
      'Whether cover runs from warehouse to warehouse',
    ],
  },
]

export const coverBySlug = Object.fromEntries(covers.map((c) => [c.slug, c]))
export const coversInGroup = (id) => covers.filter((c) => c.group === id)

// The cover finder on the home page: "I want to protect …"
// `short` is the button text, `label` completes the sentence in the WhatsApp message.
export const goals = [
  { id: 'parents', short: 'Parents’ health', label: 'my parents’ health', cover: 'health' },
  { id: 'income', short: 'Family income', label: 'my family’s income', cover: 'life' },
  { id: 'home', short: 'Home', label: 'my home in India', cover: 'fire', icon: 'home' },
  { id: 'car', short: 'Car', label: 'my car', cover: 'motor' },
  { id: 'education', short: 'Child’s education', label: 'my child’s education', cover: 'child-education' },
  { id: 'retirement', short: 'Retirement', label: 'my retirement', cover: 'retirement' },
  { id: 'trip', short: 'Travel', label: 'my next trip', cover: 'travel' },
  { id: 'business', short: 'Business', label: 'my business', cover: 'business' },
  { id: 'goods', short: 'Shipments', label: 'goods I ship', cover: 'marine' },
]
