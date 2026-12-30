import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { nav, site } from '../data/site.js'
import { coverGroups, coversInGroup } from '../data/covers.js'
import Icon from './Icon.jsx'

export default function Navbar() {
  const [menu, setMenu] = useState(false) // small screens: the whole menu
  const [covers, setCovers] = useState(false) // the list of covers
  const headerRef = useRef(null)
  const coversBtn = useRef(null)
  const menuBtn = useRef(null)

  const close = () => {
    setMenu(false)
    setCovers(false)
  }

  // Close on Escape (returning focus) and on a click outside the header.
  useEffect(() => {
    if (!menu && !covers) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      const target = menu ? menuBtn.current : coversBtn.current
      close()
      target?.focus()
    }
    const onDown = (e) => {
      if (!headerRef.current?.contains(e.target)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [menu, covers])

  return (
    <header className={`nav ${menu ? 'nav--open' : ''}`} ref={headerRef}>
      <div className="container nav__inner">
        <Link to="/" className="nav__logo" onClick={close}>
          <img src="/images/logo.webp" alt="Jain Assure, home" width="300" height="257" />
        </Link>

        <nav className="nav__menu" id="site-menu" aria-label="Main">
          <ul className="nav__links">
            <li>
              <button
                ref={coversBtn}
                type="button"
                className="nav__link"
                aria-expanded={covers}
                aria-controls="covers-menu"
                onClick={() => setCovers((v) => !v)}
              >
                Insurance <Icon name="chevron-down" size={18} className="nav__chevron" />
              </button>
              <div className="mega" id="covers-menu" hidden={!covers}>
                <div className="container mega__grid">
                  {coverGroups.map((g) => (
                    <div key={g.id}>
                      <p className="mega__title" id={`mega-${g.id}`}>{g.title}</p>
                      <ul aria-labelledby={`mega-${g.id}`}>
                        {coversInGroup(g.id).map((c) => (
                          <li key={c.slug}>
                            <Link to={`/services/${c.slug}`} onClick={close}>{c.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link className="mega__all" to="/services" onClick={close}>See all insurance</Link>
                </div>
              </div>
            </li>
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="nav__link" onClick={close}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn--marigold nav__menu-cta" onClick={close}>Request a call back</Link>
        </nav>

        <div className="nav__actions">
          <a className="nav__phone" href={site.phoneHref} aria-label={`Call ${site.phone}`}>
            <Icon name="phone" size={18} />
            <span>{site.phone}</span>
          </a>
          <Link to="/contact" className="btn btn--navy nav__cta" onClick={close}>Request a call back</Link>
          <button
            ref={menuBtn}
            type="button"
            className="nav__toggle"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="site-menu"
            onClick={() => setMenu((v) => !v)}
          >
            <Icon name={menu ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>
    </header>
  )
}
