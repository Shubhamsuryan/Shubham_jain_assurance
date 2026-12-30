import { useParams, Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { coverBySlug, coverGroups, coversInGroup } from '../data/covers.js'
import { claimSteps } from '../data/content.js'
import { Faqs, OfficeHours, PageHead, Steps, WhatsAppButton } from '../components/common.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import Icon from '../components/Icon.jsx'
import NotFound from './NotFound.jsx'
import { usePageMeta } from '../lib/usePageMeta.js'

// /services/:slug is either a client segment (nri, retail, corporate) or one cover.
export default function ServiceDetail() {
  const { slug } = useParams()
  if (services[slug]) return <Segment key={slug} service={services[slug]} />
  if (coverBySlug[slug]) return <Cover key={slug} cover={coverBySlug[slug]} />
  return <NotFound />
}

const TRAIL = [{ label: 'Insurance', to: '/services' }]

function HeadActions({ about }) {
  return (
    <>
      <a href="#enquire" className="btn btn--marigold">Request a call back</a>
      <WhatsAppButton message={`Hello JainAssure, I’d like to know more about ${about.toLowerCase().replace(/^nri/, 'NRI').replace(/^mwp act/, 'MWP Act')}.`} />
    </>
  )
}

function Enquire({ title, service }) {
  return (
    <section className="section section--mist" id="enquire">
      <div className="container split split--top split--form">
        <div>
          <h2>{title}</h2>
          <p className="lead">Leave your number and we’ll call to talk it through. We’ll compare insurers for you, and there’s no obligation to buy.</p>
        </div>
        <EnquiryForm service={service} />
      </div>
    </section>
  )
}

function Cover({ cover }) {
  usePageMeta(cover.name, cover.summary)
  const group = coverGroups.find((g) => g.id === cover.group)
  const related = coversInGroup(cover.group).filter((c) => c.slug !== cover.slug)

  return (
    <>
      <PageHead title={cover.name} text={cover.summary} trail={TRAIL} image={cover.image} icon={cover.icon}>
        <HeadActions about={cover.name} />
      </PageHead>

      <section className="section">
        <div className="container cover-body">
          <div>
            <h2>What it can cover</h2>
            <dl className="defs">
              {cover.covers.map((c) => (
                <div key={c.t}>
                  <dt>{c.t}</dt>
                  <dd>{c.d}</dd>
                </div>
              ))}
            </dl>
            {cover.extra && (
              <>
                <h2 className="cover-body__extra">{cover.extra.title}</h2>
                <ul className="bullets">
                  {cover.extra.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </>
            )}
            <p className="small">Cover varies between insurers and plans. The policy document has the final word.</p>
          </div>
          <aside className="checks">
            <h2>Check before you buy</h2>
            <ul>
              {cover.checks.map((c) => <li key={c}><Icon name="check" size={22} />{c}</li>)}
            </ul>
            <p>We go through these with you for every plan we suggest.</p>
          </aside>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <div className="section-head"><h2>When you need to claim</h2></div>
          <Steps items={claimSteps} />
        </div>
      </section>

      <Enquire title={`Ask us about ${cover.name.replace(/^(?!MWP)./, (m) => m.toLowerCase())}`} service={cover.name} />

      <section className="section">
        <div className="container story">
          <h2>More for {group.title.toLowerCase()}</h2>
          <ul className="link-list">
            {related.map((c) => (
              <li key={c.slug}><Link to={`/services/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

function Segment({ service }) {
  usePageMeta(service.title, service.tagline)
  const isNri = service.slug === 'nri'

  return (
    <>
      <PageHead title={service.title} text={service.tagline} trail={TRAIL} image={service.image} imagePosition={service.imagePosition}>
        <HeadActions about={service.title} />
      </PageHead>

      <section className="section">
        <div className="container story">
          <div>
            <h2>What we arrange</h2>
            <p>{service.intro}</p>
          </div>
          <dl className="defs">
            {service.coverage.map((c) => (
              <div key={c.name}>
                <dt>{c.cover ? <Link to={`/services/${c.cover}`}>{c.name}</Link> : c.name}</dt>
                <dd>{c.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--navy">
        <div className={`container ${isNri ? 'split' : ''}`}>
          <div>
            <h2>{isNri ? 'We work around your day' : 'How we work with you'}</h2>
            <ul className={`ticks ${isNri ? '' : 'ticks--wide'}`}>
              {service.why.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
          {isNri && <OfficeHours />}
        </div>
      </section>

      <section className="section">
        <div className="container story">
          <h2>Common questions</h2>
          <Faqs items={service.faqs} />
        </div>
      </section>

      <Enquire title="Talk to an advisor" service={isNri ? 'NRI insurance' : undefined} />
    </>
  )
}
