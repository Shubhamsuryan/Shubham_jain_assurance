import { Link } from 'react-router-dom'
import { nav, site } from '../data/site.js'
import Icon from './Icon.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="brand__name">Jain<span style={{ color: 'var(--gold)' }}>Assure</span></span>
            <p>
              Trusted insurance advice for Retail, Corporate and NRI clients —
              serving families and businesses since {site.foundedYear}.
            </p>
            <div className="footer__socials">
              <a href={site.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
              <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul className="footer__list">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer__list">
              <li><Link to="/services/nri">NRI Insurance</Link></li>
              <li><Link to="/services/retail">Retail Insurance</Link></li>
              <li><Link to="/services/corporate">Corporate Insurance</Link></li>
              <li><Link to="/clients">Clients & Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4>Get in touch</h4>
            <ul className="footer__list footer__contact">
              <li><Icon name="phone" size={17} /> <a href={site.phoneHref}>{site.phone}</a></li>
              <li><Icon name="mail" size={17} /> <a href={site.emailHref}>{site.email}</a></li>
              <li><Icon name="chat" size={17} /> <a href={site.whatsappHref} target="_blank" rel="noreferrer">WhatsApp us</a></li>
              <li><Icon name="map-pin" size={17} /> <span>{site.address}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {site.legalName}. All rights reserved.</span>
          <span>Insurance is subject to the terms & conditions of the respective insurer.</span>
        </div>
      </div>
    </footer>
  )
}
