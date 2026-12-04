import { Link } from 'react-router-dom'
import { site, trustStats } from '../data/site.js'
import Icon from './Icon.jsx'

const SERVICE_ICON = { nri: 'globe', retail: 'users', corporate: 'building' }

export function PageHead({ title, subtitle, crumb }) {
  return (
    <section className="page-head">
      <div className="container page-head__inner">
        {crumb && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">›</span> {crumb}
          </nav>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, text, center }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function ServiceCard({ service }) {
  return (
    <article className={`card ${service.featured ? 'card--featured' : ''}`}>
      {service.featured && <span className="card__tag">Primary focus</span>}
      <span className="card__ico">
        <Icon name={SERVICE_ICON[service.slug] || 'shield-check'} size={28} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.intro}</p>
      <Link to={`/services/${service.slug}`} className="card__link">
        Learn more <Icon name="arrow-right" size={17} />
      </Link>
    </article>
  )
}

export function Testimonial({ item }) {
  return (
    <figure className="testimonial">
      <Icon name="quote" size={34} className="testimonial__quote-ic" />
      <div className="testimonial__stars" aria-label={`${item.rating} out of 5`}>
        {Array.from({ length: item.rating }).map((_, i) => (
          <Icon key={i} name="star" size={17} />
        ))}
      </div>
      <blockquote className="testimonial__quote">“{item.quote}”</blockquote>
      <figcaption className="testimonial__who">
        <span className="testimonial__avatar" aria-hidden="true">{item.name.charAt(0)}</span>
        <span>
          <span className="testimonial__name">{item.name}</span>
          <br />
          <span className="testimonial__role">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export function Stats() {
  return (
    <div className="stats">
      {trustStats.map((s) => (
        <div className="stat" key={s.label}>
          <span className="stat__ic"><Icon name={s.icon || 'shield-check'} size={26} /></span>
          <div className="stat__value">{s.value}</div>
          <div className="stat__label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

export function CTABanner({
  title = 'Not sure which cover is right for you?',
  text = 'Talk to an advisor who will compare options across insurers — honestly, with no obligation.',
}) {
  return (
    <div className="cta">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="cta__actions">
        <Link to="/contact" className="btn btn--gold">
          Request a call back <Icon name="arrow-right" size={17} />
        </Link>
        <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn--on-navy">
          <Icon name="chat" size={17} /> WhatsApp
        </a>
      </div>
    </div>
  )
}
