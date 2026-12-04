import { serviceList } from '../data/services.js'
import { PageHead, SectionHead, ServiceCard, CTABanner } from '../components/common.jsx'
import Reveal from '../components/Reveal.jsx'

export default function ServicesIndex() {
  return (
    <>
      <PageHead
        crumb="Services"
        title="Our insurance services"
        subtitle="Independent advice across Retail, Corporate and NRI segments — we compare options across insurers so you only pay for the cover you need."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHead center eyebrow="Choose a segment" title="Three ways we protect what matters" />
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

      <section className="section--tight section--alt">
        <div className="container">
          <Reveal><CTABanner /></Reveal>
        </div>
      </section>
    </>
  )
}
