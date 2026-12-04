import { site } from '../data/site.js'
import { milestones, awards } from '../data/content.js'
import { PageHead, SectionHead, Stats, CTABanner } from '../components/common.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'

const VALUES = [
  { ic: 'handshake', t: 'Honesty first', d: 'We recommend what you need — not the policy that pays us most. Independent advice across insurers.' },
  { ic: 'shield-check', t: 'There at claim time', d: 'Selling is easy; claims are the test. We stand beside you through the paperwork and follow-up.' },
  { ic: 'globe', t: 'Wherever you are', d: 'From across the street to across the world, we service your cover remotely and reliably.' },
]

export default function About() {
  return (
    <>
      <PageHead
        crumb="About"
        title={`Trusted insurance advice since ${site.foundedYear}`}
        subtitle="A family business built on one promise — honest advice that puts the client first."
      />

      {/* Story */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2>From one man's promise to three generations of families</h2>
            <p>
              JainAssure began in {site.foundedYear}, founded by Puneet Ji's
              father at a time when insurance was sold door to door and trust was
              everything. He built the business on a simple idea: explain cover
              plainly, recommend only what a family actually needs, and be there
              when a claim arises.
            </p>
            <p>
              More than {site.yearsOfService} years later, that same principle
              guides us. We've grown from individual policies to serving
              businesses and, increasingly, Non-Resident Indians who need someone
              they can trust to manage their insurance back home.
            </p>
            <p>
              Today JainAssure is digital-first — you can reach us on WhatsApp,
              sign documents online and track renewals remotely — but the
              relationship at the centre of it all hasn't changed.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="illus">
              <span className="illus__ring" style={{ width: 320, height: 320 }} />
              <span className="illus__ring" style={{ width: 230, height: 230 }} />
              <span className="illus__badge"><Icon name="handshake" size={60} /></span>
              <span className="illus__note">Founder & team photo goes here</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <SectionHead
              eyebrow="Our journey"
              title="Four decades of service"
              text="A short history of how we grew — and who we grew to serve."
            />
          </Reveal>
          <Reveal>
            <ol className="timeline">
              {milestones.map((m) => (
                <li key={m.year}>
                  <span className="timeline__year">{m.year}</span>
                  <p style={{ margin: '4px 0 0' }}>{m.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section section--navy">
        <div className="container">
          <Reveal><Stats /></Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead center eyebrow="What we stand for" title="Values that haven't changed since 1984" />
          </Reveal>
          <div className="grid grid--3">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 90}>
                <article className="card feature">
                  <span className="feature__ico"><Icon name={v.ic} size={26} /></span>
                  <h3>{v.t}</h3>
                  <p>{v.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <SectionHead
              center
              eyebrow="Awards & achievements"
              title="Recognised for service, trusted by clients"
              text="Sample recognitions shown for layout — replace with JainAssure's real awards before launch."
            />
          </Reveal>
          <div className="grid grid--2">
            {awards.map((a, i) => (
              <Reveal key={a.title} delay={(i % 2) * 90}>
                <article className="card award-card">
                  <span className="award-card__ico"><Icon name="award" size={26} /></span>
                  <div>
                    <span className="timeline__year">{a.year}</span>
                    <h3 style={{ margin: '2px 0 6px' }}>{a.title}</h3>
                    <p style={{ margin: 0 }}>{a.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <Reveal>
            <CTABanner
              title="Have a question about your cover?"
              text="We're happy to review your existing policies — no obligation."
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
