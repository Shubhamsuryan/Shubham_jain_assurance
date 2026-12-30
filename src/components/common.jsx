import { Link } from 'react-router-dom'
import { coverGroups, coversInGroup } from '../data/covers.js'
import { places, site, whatsappLink } from '../data/site.js'
import { awards } from '../data/content.js'
import { officeHoursIn, useNow } from '../lib/officeHours.js'
import Icon from './Icon.jsx'
import Photo from './Photo.jsx'

export function WhatsAppButton({ message = 'Hello JainAssure, I’d like some advice about insurance.', children = 'Ask on WhatsApp', className = 'btn--outline' }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={`btn ${className}`}>
      <Icon name="whatsapp" size={20} /> {children}
    </a>
  )
}

// Header for every page except Home. `image` is cropped to the shield.
export function PageHead({ title, text, trail = [], image, imagePosition, icon, children }) {
  return (
    <section className="page-head">
      <div className={`container page-head__inner ${image || icon ? 'page-head__inner--media' : ''}`}>
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              {trail.map((t) => <li key={t.to}><Link to={t.to}>{t.label}</Link></li>)}
            </ol>
          </nav>
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
          {children && <div className="actions">{children}</div>}
        </div>
        {image && (
          <div className="shield-photo">
            <Photo src={image} width={700} height={500} small={400} sizes="(max-width: 760px) 130px, 550px" priority style={{ objectPosition: imagePosition }} />
          </div>
        )}
        {!image && icon && (
          <div className="shield-photo shield-photo--icon"><Icon name={icon} size={150} strokeWidth="1" /></div>
        )}
      </div>
    </section>
  )
}

// All covers, grouped, each led by the situation it's for.
// On phones each group is a card. `swipe` lays the cards side by side.
export function CoverDirectory({ headingLevel: H = 'h3', swipe = false }) {
  return (
    <div className={`directory ${swipe ? 'swipe' : ''}`}>
      {coverGroups.map((g) => (
        <section className="directory__group" key={g.id} aria-labelledby={`group-${g.id}`}>
          <div className="directory__intro">
            <div className="directory__photo">
              <Photo src={g.image} width={700} height={500} small={400} sizes="(max-width: 759px) 230px, (max-width: 900px) 260px, 400px" />
            </div>
            <div>
              <H id={`group-${g.id}`}>{g.title}</H>
              <p>{g.text}</p>
            </div>
          </div>
          <ul className="directory__list">
            {coversInGroup(g.id).map((c) => (
              <li key={c.slug}>
                <Link to={`/services/${c.slug}`}>
                  <Icon name={c.icon} size={28} />
                  <span className="directory__text">
                    <span className="directory__event">{c.event}</span>
                    <span className="directory__name">{c.name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

// Our office hours converted to the cities clients live in.
// `short` leaves out some cities on phones. The NRI page always has them all.
export function OfficeHours({ short = false }) {
  const now = useNow()
  const isOpen = now && officeHoursIn('Asia/Kolkata', now).isOpen

  return (
    <div className={`hours ${short ? 'hours--short' : ''}`}>
      <table>
        <caption>
          {now ? `Our office is ${isOpen ? 'open' : 'closed'} right now. ` : ''}We’re open Monday to Saturday.
        </caption>
        <thead>
          <tr>
            <th scope="col">City</th>
            <th scope="col">Now</th>
            <th scope="col">Our hours there</th>
          </tr>
        </thead>
        <tbody>
          {places.map((p) => {
            const h = now && officeHoursIn(p.tz, now)
            return (
              <tr key={p.id} data-place={p.id}>
                <th scope="row">{p.city}</th>
                <td>{h ? h.now : '…'}</td>
                <td>{h ? `${h.open} – ${h.close}` : '…'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// `sizes` is set below the real width on phones: it keeps very sharp screens on
// the smaller files, which still show at about twice the needed resolution.
export function AwardGallery({ headingLevel: H = 'h3', priority = false, swipe = false }) {
  return (
    <ul className={`awards ${swipe ? 'swipe' : ''}`} aria-label="Awards" tabIndex={swipe ? 0 : undefined}>
      {awards.map((a, i) => (
        <li className={`award award--${a.id}`} key={a.id}>
          <Photo src={a.image} alt={a.alt} width={a.width} height={a.height} small={a.small} sizes={a.width > a.height ? '(max-width: 760px) 260px, 800px' : '(max-width: 760px) 150px, 400px'} priority={priority && i === 0} />
          <div>
            <H>{a.title}</H>
            <p>{a.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

// A real sequence, so the numbers mean something.
export function Steps({ items }) {
  return (
    <ol className={`steps steps--${items.length}`}>
      {items.map((s) => (
        <li key={s.t}>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
        </li>
      ))}
    </ol>
  )
}

export function Faqs({ items }) {
  return (
    <div className="faqs">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}<Icon name="chevron-down" size={22} /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function CallBand({ title = 'Not sure what you need? Ask us.', text = 'We’ll look at what you already have, compare insurers and tell you what we’d do. There’s no obligation to buy.' }) {
  return (
    <section className="call-band">
      <div className="container call-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="call-band__contact">
          <a className="call-band__phone" href={site.phoneHref}>{site.phone}</a>
          <p>{site.hoursLabel}</p>
          <div className="actions">
            <Link to="/contact" className="btn btn--navy">Request a call back</Link>
            <WhatsAppButton className="btn--outline large-only" />
          </div>
        </div>
      </div>
    </section>
  )
}
