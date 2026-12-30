import { Link } from 'react-router-dom'
import { nav, site } from '../data/site.js'
import { coverGroups, coversInGroup } from '../data/covers.js'
import Icon from './Icon.jsx'

const SOCIAL = { linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram' }
const socials = Object.entries(site.social).filter(([, url]) => url)

const CONTACT = [
  { icon: 'phone', label: 'Call', value: site.phone, href: site.phoneHref },
  { icon: 'mail', label: 'Email', value: site.email, href: site.emailHref },
  { icon: 'map-pin', label: 'Visit', value: site.address, href: site.mapHref, external: true },
]
const newTab = { target: '_blank', rel: 'noreferrer' }

function Logo() {
  return <img className="footer__logo" src="/images/logo-white.webp" alt="Jain Assure. Well Insured, Well Lived" width="300" height="257" loading="lazy" />
}

function CoverLinks({ group }) {
  return (
    <ul>
      {coversInGroup(group).map((c) => (
        <li key={c.slug}><Link to={`/services/${c.slug}`}>{c.name}</Link></li>
      ))}
    </ul>
  )
}

// Tablets and larger: everything visible in columns.
function WideFooter() {
  return (
    <div className="footer__grid large-only">
      <div>
        <Logo />
        <address>
          {CONTACT.map((c) => (
            <a key={c.label} href={c.href} {...(c.external ? newTab : {})}>{c.value}</a>
          ))}
        </address>
      </div>
      {coverGroups.map((g) => (
        <div key={g.id}>
          <h2>{g.title}</h2>
          <CoverLinks group={g.id} />
        </div>
      ))}
      <div>
        <h2>JainAssure</h2>
        <ul>
          <li><Link to="/services">All insurance</Link></li>
          {nav.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}
          {socials.map(([key, url]) => <li key={key}><a href={url} {...newTab}>{SOCIAL[key]}</a></li>)}
        </ul>
      </div>
    </div>
  )
}

// Phones: contact rows to tap, insurance folded away, then site links.
function PhoneFooter() {
  return (
    <div className="footer-phone small-only">
      <Logo />

      <address className="footer-phone__contact">
        {CONTACT.map((c) => (
          <a key={c.label} href={c.href} {...(c.external ? newTab : {})}>
            <span className="footer-phone__icon"><Icon name={c.icon} size={22} /></span>
            <span>
              <span className="footer-phone__label">{c.label}</span>
              <span className="footer-phone__value">{c.value}</span>
            </span>
          </a>
        ))}
      </address>

      <div className="footer-phone__covers">
        {coverGroups.map((g) => (
          <details key={g.id} name="footer-covers">
            <summary>{g.title}<Icon name="chevron-down" size={22} /></summary>
            <CoverLinks group={g.id} />
          </details>
        ))}
      </div>

      <ul className="footer-phone__site">
        {nav.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}
        {socials.map(([key, url]) => <li key={key}><a href={url} {...newTab}>{SOCIAL[key]}</a></li>)}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <WideFooter />
        <PhoneFooter />
        <div className="footer__bottom">
          <img src="/images/qro-mark.webp" alt="Quality Research Organization, QRO Certification LLP" width="160" height="160" loading="lazy" />
          <p>
            Insurance is subject to the terms and conditions of the insurer. Read the policy document
            carefully before you buy.
          </p>
          <p>© {new Date().getFullYear()} {site.legalName}</p>
        </div>
      </div>
    </footer>
  )
}
