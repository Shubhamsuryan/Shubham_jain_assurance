import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { places, site, whatsappLink } from '../data/site.js'
import { coverBySlug, goals } from '../data/covers.js'
import { officeHoursIn, useNow } from '../lib/officeHours.js'
import { ShieldBackdrop } from './Shield.jsx'
import Icon from './Icon.jsx'

export function FinderSentence({ place, goal, choose }) {
  const goalsRef = useRef(null)

  // On phones the result sits below the buttons, often off screen. Bring the
  // buttons to the top so the visitor sees what their choice changed.
  const chooseGoal = (e) => {
    choose('protect')(e)
    if (!window.matchMedia('(max-width: 759px)').matches) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    goalsRef.current.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <div className="finder">
      <p className="finder__sentence">
        I live in{' '}
        <select aria-label="Where you live" name="from" value={place.id} onChange={choose('from')}>
          {places.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>{' '}
        and want to protect
      </p>
      <div className="finder__goals" ref={goalsRef} role="radiogroup" aria-label="What you want to protect">
        {goals.map((g) => (
          <label key={g.id}>
            <input type="radio" name="protect" value={g.id} checked={g.id === goal.id} onChange={chooseGoal} />
            <Icon name={g.icon ?? coverBySlug[g.cover].icon} size={22} />
            <span>{g.short}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export function FinderResult({ place, goal }) {
  const now = useNow()
  const cover = coverBySlug[goal.cover]
  const hours = now && officeHoursIn(place.tz, now)
  const abroad = place.id !== 'india'
  const message = `Hello JainAssure, I live in ${place.label} and want to protect ${goal.label}. Please help me with ${cover.name.toLowerCase()}.`

  return (
    <div className="finder-card">
      <ShieldBackdrop />
      <div className="finder-card__body">
        <span className="finder-card__badge small-only"><Icon name={goal.icon ?? cover.icon} size={28} /></span>
        <div aria-live="polite">
          <p className="finder-card__lead">The cover for that is</p>
          <h2>{cover.name}</h2>
          <ul>
            {cover.covers.slice(0, 3).map((c) => (
              <li key={c.t}><Icon name="check" size={20} /> {c.t}</li>
            ))}
          </ul>
        </div>
        <p className="finder-card__hours">
          {!hours ? (
            <>Office hours: {site.hoursLabel}.</>
          ) : abroad ? (
            <>It’s {hours.now} in {place.city}. Our office is open {hours.open} to {hours.close} your time.</>
          ) : (
            <>Our office is {hours.isOpen ? 'open now, until' : 'closed now. Hours are'} {hours.isOpen ? hours.close : `${hours.open} to ${hours.close}, Monday to Saturday`}.</>
          )}
        </p>
        <a className="btn btn--marigold" href={whatsappLink(message)} target="_blank" rel="noreferrer">
          <Icon name="whatsapp" size={20} /> Ask on WhatsApp
        </a>
        <Link to={`/services/${cover.slug}`}>What it covers</Link>
      </div>
    </div>
  )
}
