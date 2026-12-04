import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { nav, site } from '../data/site.js'
import Icon from './Icon.jsx'

const DROP_META = {
  '/services/nri': { icon: 'globe', desc: 'Cover for Non-Resident Indians' },
  '/services/retail': { icon: 'users', desc: 'Individuals & families' },
  '/services/corporate': { icon: 'building', desc: 'Businesses of every size' },
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Utility bar */}
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__left">
            <a href={site.phoneHref}><Icon name="phone" size={15} /> {site.phone}</a>
            <a href={site.emailHref}><Icon name="mail" size={15} /> {site.email}</a>
          </div>
          <div className="topbar__right">
            <span>Mon–Sat, 9:30am–6:30pm</span>
            <span className="topbar__socials">
              <a href={site.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
              <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
            </span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header className={`nav ${open ? 'nav--open' : ''} ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <Link to="/" className="brand" onClick={close} aria-label="JainAssure home">
            <span className="brand__mark">
              <Icon name="shield-check" size={24} />
            </span>
            <span className="brand__text">
              <span className="brand__name">Jain<span>Assure</span></span>
              <span className="brand__sub">Insurance · Since {site.foundedYear}</span>
            </span>
          </Link>

          <nav aria-label="Primary">
            <ul className="nav__links">
              {nav.map((item) =>
                item.children ? (
                  <li className="nav__item" key={item.label}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`}
                      onClick={close}
                    >
                      {item.label} <Icon name="arrow-right" size={14} style={{ transform: 'rotate(90deg)' }} />
                    </NavLink>
                    <div className="nav__dropdown">
                      {item.children.map((child) => {
                        const meta = DROP_META[child.to] || {}
                        return (
                          <Link
                            key={child.to}
                            to={child.to}
                            className={`nav__drop-link ${child.featured ? 'featured' : ''}`}
                            onClick={close}
                          >
                            <span className="nav__drop-ico">
                              <Icon name={meta.icon || 'shield-check'} size={20} />
                            </span>
                            <span>
                              <span className="t">{child.label}</span>
                              <br />
                              <small>{meta.desc}</small>
                            </span>
                            {child.featured && <span className="tag">Focus</span>}
                          </Link>
                        )
                      })}
                    </div>
                  </li>
                ) : (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`}
                      onClick={close}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="nav__cta">
            <Link to="/contact" className="btn btn--primary">
              Get a Quote <Icon name="arrow-right" size={17} />
            </Link>
            <button
              className="nav__toggle"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
