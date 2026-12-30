import { clients, testimonials, successStories } from '../data/content.js'
import { PageHead, SectionHead, Testimonial, CTABanner } from '../components/common.jsx'
import ReviewCTA from '../components/ReviewCTA.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'

export default function Clients() {
  return (
    <>
      <PageHead
        crumb="Clients"
        title="Clients, stories & reviews"
        subtitle="The families and businesses we serve are the best measure of our work. Here's a look at who trusts us and what we've helped them achieve."
      />

      {/* Major clients */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead
              center
              eyebrow="Major clients"
              title="Businesses that rely on JainAssure"
              text="Sample client names shown for layout — replace with real, permitted client names or logos."
            />
          </Reveal>
        </div>
        <div className="marquee">
          <div className="marquee__track">
            {[...clients, ...clients].map((c, i) => (
              <span className="client-chip" key={i}><Icon name="briefcase" size={18} /> {c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <SectionHead
              eyebrow="Success stories"
              title="Real outcomes, across segments"
              text="Illustrative case studies — replace with approved client stories before launch."
            />
          </Reveal>
          <div className="grid grid--3">
            {successStories.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <article className="card">
                  <span className="card__tag">{s.segment}</span>
                  <span className="card__ico"><Icon name="check-circle" size={28} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead
              center
              eyebrow="Testimonials"
              title="In our clients' words"
              text="Sample testimonials — replace with real, consented reviews before launch."
            />
          </Reveal>
          <div className="grid grid--2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 90}><Testimonial item={t} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Review CTA */}
      <section className="section--tight section--alt">
        <div className="container" style={{ maxWidth: 840 }}>
          <Reveal><ReviewCTA /></Reveal>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <Reveal>
            <CTABanner
              title="Join the families & businesses we protect"
              text="Start with a free, no-obligation review of your cover."
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
