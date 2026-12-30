import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { steps } from '../data/content.js'
import { AwardGallery, CallBand, CoverDirectory, OfficeHours, Steps } from '../components/common.jsx'
import { FinderResult, FinderSentence } from '../components/CoverFinder.jsx'
import ReviewCTA from '../components/ReviewCTA.jsx'
import { useCoverFinder } from '../lib/useCoverFinder.js'
import { usePageMeta } from '../lib/usePageMeta.js'

export default function Home() {
  usePageMeta(null, 'Family-run insurance advice since 1984. Health, life, motor, property, business and NRI insurance, with help when you claim.')
  const finder = useCoverFinder()

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__intro">
            <h1>Insurance in India, looked after since 1984</h1>
            <p className="hero__text">
              We’re a family of insurance advisors in Ghaziabad. We compare insurers, handle the paperwork
              and stay with you when you claim<span className="large-only">, whether you live nearby or overseas</span>.
            </p>
          </div>
          <FinderSentence {...finder} />
          <FinderResult {...finder} />
        </div>
      </section>

      <section className="section section--covers">
        <div className="container">
          <div className="section-head">
            <h2>Start with what worries you</h2>
            <p>Each of these has a cover behind it. Pick one to see what it pays for and what to check before you buy.</p>
          </div>
          <CoverDirectory swipe />
        </div>
      </section>

      <section className="section section--navy">
        <div className="container split">
          <div>
            <h2>You moved abroad. Your responsibilities didn’t.</h2>
            <p className="lead">{services.nri.intro}</p>
            <ul className="ticks large-only">
              {services.nri.why.slice(0, 3).map((w) => <li key={w}>{w}</li>)}
            </ul>
            <Link to="/services/nri" className="btn btn--marigold">See insurance for NRIs</Link>
          </div>
          <OfficeHours short />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>From first call to settled claim</h2>
          </div>
          <Steps items={steps} />
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <div className="section-head">
            <h2>Recognised by the insurers we work with</h2>
          </div>
          <AwardGallery swipe />
          <Link to="/awards" className="text-link small-only">See all awards</Link>
        </div>
      </section>

      <section className="section">
        <div className="container story">
          <h2>A family business, for other families</h2>
          <div>
            <p className="lead">
              Puneet Jain’s father started in 1984 with a simple rule: explain cover plainly, recommend only
              what a family needs, and be there when they claim.
            </p>
            <p>
              We’ve since added corporate insurance and a service for Indians abroad. The rule hasn’t changed.
            </p>
            <Link to="/about" className="text-link">Read our story</Link>
          </div>
        </div>
      </section>

      <ReviewCTA />
      <CallBand />
    </>
  )
}
