import { Link } from 'react-router-dom'
import { serviceList } from '../data/services.js'
import { CallBand, CoverDirectory, PageHead } from '../components/common.jsx'
import Icon from '../components/Icon.jsx'
import { usePageMeta } from '../lib/usePageMeta.js'

export default function ServicesIndex() {
  usePageMeta('Insurance we arrange', 'Health, life, motor, travel, property, retirement, business, cyber, marine and NRI insurance, compared across insurers.')

  return (
    <>
      <PageHead
        title="Insurance for every part of life and work"
        text="We compare plans across insurers and explain the differences, so you pay only for the cover you need."
      />
      <section className="section section--covers">
        <div className="container"><CoverDirectory headingLevel="h2" /></div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <div className="section-head">
            <h2>Or tell us who you’re insuring</h2>
          </div>
          <ul className="segments">
            {serviceList.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>
                  <Icon name={s.icon} size={34} />
                  <strong>{s.title}</strong>
                  <span>{s.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallBand />
    </>
  )
}
