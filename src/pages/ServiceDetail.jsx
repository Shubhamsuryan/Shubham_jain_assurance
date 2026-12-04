import { useParams, Navigate, Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { testimonials } from '../data/content.js'
import { PageHead, SectionHead, Testimonial, CTABanner } from '../components/common.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { coverageIcon } from '../lib/coverageIcon.js'

const CLAIM_STEPS = [
  { ic: 'chat', t: 'Notify us', d: 'Tell us about the claim — one message is enough to get started.' },
  { ic: 'document', t: 'We prepare papers', d: 'We help gather and submit the documentation the insurer needs.' },
  { ic: 'headset', t: 'We follow up', d: 'We liaise with the insurer and keep you updated until it’s settled.' },
]

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services[slug]

  if (!service) return <Navigate to="/services" replace />

  const related = testimonials.filter((t) => t.segment.toLowerCase() === slug)

  return (
    <>
      <PageHead
        crumb={<><Link to="/services">Services</Link> <span aria-hidden="true">›</span> {service.title}</>}
        title={service.title}
        subtitle={service.tagline}
      />

      {/* Intro */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">{service.short}</p>
            <h2>What this cover is for</h2>
            <p className="lead">{service.intro}</p>
            <Link to="/contact" className="btn btn--primary" style={{ marginTop: 12 }}>
              Talk to an advisor <Icon name="arrow-right" size={17} />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="card" style={{ background: 'var(--bg-alt)' }}>
              <h3>Why clients choose us for this</h3>
              <ul className="feature-list" style={{ marginTop: 16 }}>
                {service.why.map((w) => (
                  <li key={w}><Icon name="check" size={18} /> {w}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Coverage */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <SectionHead
              eyebrow="What's covered"
              title="Types of cover we arrange"
              text="Plans are tailored to your situation — these are the main categories we help with."
            />
          </Reveal>
          <div className="grid grid--3">
            {service.coverage.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 80}>
                <article className="cover-card">
                  <span className="cover-card__ico"><Icon name={coverageIcon(c.name)} size={24} /></span>
                  <div>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Claims process */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead center eyebrow="At claim time" title="We handle the hard part" text="The part that matters most — here's how a claim works with us." />
          </Reveal>
          <div className="grid grid--3">
            {CLAIM_STEPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 90}>
                <article className="card feature">
                  <span className="feature__ico"><Icon name={s.ic} size={26} /></span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs?.length > 0 && (
        <section className="section section--alt">
          <div className="container" style={{ maxWidth: 840 }}>
            <Reveal><SectionHead center eyebrow="Good to know" title="Frequently asked questions" /></Reveal>
            <Reveal>
              <div>
                {service.faqs.map((f) => (
                  <details className="faq" key={f.q}>
                    <summary>{f.q}</summary>
                    <div className="faq__body">{f.a}</div>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Related testimonials */}
      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <Reveal>
              <SectionHead center title={`What ${service.short} clients say`} text="Sample testimonials — replace with real reviews before launch." />
            </Reveal>
            <div className="grid grid--2">
              {related.map((t, i) => (
                <Reveal key={t.name} delay={i * 90}><Testimonial item={t} /></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry */}
      <section className="section section--alt">
        <div className="container" style={{ maxWidth: 780 }}>
          <Reveal><SectionHead center eyebrow="Get started" title={`Enquire about ${service.title}`} /></Reveal>
          <Reveal><EnquiryForm /></Reveal>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <Reveal><CTABanner /></Reveal>
        </div>
      </section>
    </>
  )
}
