import { Link } from 'react-router-dom'
import { site } from '../data/site.js'
import { services, serviceList } from '../data/services.js'
import { testimonials, clients } from '../data/content.js'
import { SectionHead, ServiceCard, Testimonial, Stats, CTABanner } from '../components/common.jsx'
import ReviewCTA from '../components/ReviewCTA.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'

const STEPS = [
  { t: 'Tell us your needs', d: 'Share your situation over a call, WhatsApp or our enquiry form — no jargon required.' },
  { t: 'We compare insurers', d: 'We shortlist the best-value plans across multiple insurers and explain the trade-offs.' },
  { t: 'You choose & sign', d: 'Pick the cover that fits. Paperwork and KYC are handled digitally — e-sign from anywhere.' },
  { t: 'We stay by your side', d: 'Renewals, changes and claims — one relationship manager looks after it all.' },
]

const WHY = [
  { ic: 'handshake', t: 'Honest, independent advice', d: 'We compare across insurers, not sell one brand. You only pay for cover you need.' },
  { ic: 'shield-check', t: 'Real support at claim time', d: 'Selling is easy; claims are the test. We handle documentation and follow-up for you.' },
  { ic: 'globe', t: 'Wherever you are', d: 'From across the street to across the world, we service your cover remotely and reliably.' },
]

export default function Home() {
  const nri = services.nri

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <span className="hero__badge">
              <Icon name="star" size={15} /> Trusted since {site.foundedYear} · {site.yearsOfService}+ years
            </span>
            <h1>
              Insurance for your family and assets in India —{' '}
              <span className="hero__focus">wherever you live.</span>
            </h1>
            <p>
              JainAssure is a family-run insurance advisor serving Retail,
              Corporate and NRI clients. We specialise in{' '}
              <strong style={{ color: '#fff' }}>NRI Insurance Services</strong> —
              protecting what matters back home, with paperwork and claims handled
              on your behalf.
            </p>
            <div className="hero__cta">
              <Link to="/services/nri" className="btn btn--gold btn--lg">
                Explore NRI Insurance <Icon name="arrow-right" size={18} />
              </Link>
              <Link to="/contact" className="btn btn--on-navy btn--lg">
                Free consultation
              </Link>
            </div>
            <div className="hero__mini">
              <div><b>40+</b><span>Years of trust</span></div>
              <div><b>10,000+</b><span>Policies serviced</span></div>
              <div><b>3</b><span>Generations insured</span></div>
            </div>
          </div>

          {/* Visual */}
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__shield">
              <Icon name="shield-check" size={120} />
            </div>
            <div className="hero__float hero__float--1">
              <span className="ic" style={{ background: 'var(--accent-bg)', color: 'var(--blue)' }}>
                <Icon name="globe" size={20} />
              </span>
              <span><b>NRI cover</b><small>Across time zones</small></span>
            </div>
            <div className="hero__float hero__float--2">
              <span className="ic" style={{ background: '#ecfdf5', color: '#047857' }}>
                <Icon name="check-circle" size={20} />
              </span>
              <span><b>Claim settled</b><small>Handled for you</small></span>
            </div>
            <div className="hero__float hero__float--3">
              <span className="ic" style={{ background: 'var(--gold-50)', color: 'var(--gold)' }}>
                <Icon name="headset" size={20} />
              </span>
              <span><b>24/7 support</b><small>WhatsApp & email</small></span>
            </div>
          </div>
        </div>

        {/* Insurer trust strip */}
        <div className="trust-strip">
          <div className="container trust-strip__inner">
            <b>Independent advice across leading insurers</b>
            <span>Health · Life · Motor · Home · Travel · Marine · Cyber · Group</span>
          </div>
        </div>
      </section>

      {/* ===== Trust stats ===== */}
      <section className="section--tight section--alt">
        <div className="container">
          <Reveal><Stats /></Reveal>
        </div>
      </section>

      {/* ===== Services ===== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead
              center
              eyebrow="What we do"
              title="Cover for every stage of life and business"
              text="From individuals and families to growing companies and Non-Resident Indians — we advise across all three segments, and compare across insurers, not just one brand."
            />
          </Reveal>
          <div className="grid grid--3">
            {serviceList.map((s, i) => (
              <Reveal key={s.slug} delay={i * 90}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NRI spotlight ===== */}
      <section className="section section--navy">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Primary growth focus</p>
            <h2>NRI Insurance, handled across time zones</h2>
            <p style={{ color: '#c7d4ec' }}>{nri.intro}</p>
            <ul className="feature-list" style={{ marginTop: 22 }}>
              {nri.why.slice(0, 4).map((w) => (
                <li key={w} style={{ color: '#d6e0f3' }}>
                  <Icon name="check" size={18} /> {w}
                </li>
              ))}
            </ul>
            <Link to="/services/nri" className="btn btn--gold" style={{ marginTop: 26 }}>
              See NRI cover & FAQs <Icon name="arrow-right" size={17} />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="illus">
              <span className="illus__ring" style={{ width: 300, height: 300 }} />
              <span className="illus__ring" style={{ width: 210, height: 210 }} />
              <span className="illus__badge"><Icon name="globe" size={64} /></span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead
              center
              eyebrow="How it works"
              title="Getting covered is simple"
              text="A clear, four-step process — the same whether you're down the road or overseas."
            />
          </Reveal>
          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 80}>
                <div className="step">
                  <span className="step__num">{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Why choose us ===== */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <SectionHead
              eyebrow="The JainAssure difference"
              title="Three generations of trust"
              text="Started in 1984 by Puneet Ji's father on one principle — honest advice, not hard selling. Decades on, that principle still runs everything we do."
            />
          </Reveal>
          <div className="grid grid--3">
            {WHY.map((w, i) => (
              <Reveal key={w.t} delay={i * 90}>
                <article className="card feature">
                  <span className="feature__ico"><Icon name={w.ic} size={26} /></span>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Link to="/about" className="btn btn--ghost">Our story <Icon name="arrow-right" size={17} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead
              center
              eyebrow="In their words"
              title="Clients who trust us"
              text="Sample testimonials shown for layout — replace with real, consented reviews before launch."
            />
          </Reveal>
          <div className="grid grid--3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <Testimonial item={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Clients marquee ===== */}
      <section className="section--tight section--alt">
        <div className="container">
          <Reveal><SectionHead center title="Businesses that rely on us" /></Reveal>
        </div>
        <div className="marquee">
          <div className="marquee__track">
            {[...clients, ...clients].map((c, i) => (
              <span className="client-chip" key={i}>
                <Icon name="briefcase" size={18} /> {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Review CTA ===== */}
      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
          <Reveal><ReviewCTA /></Reveal>
        </div>
      </section>

      {/* ===== CTA banner ===== */}
      <section className="section--tight">
        <div className="container">
          <Reveal><CTABanner /></Reveal>
        </div>
      </section>
    </>
  )
}
