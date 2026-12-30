import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { places } from '../data/site.js'
import { goals } from '../data/covers.js'
import { useHydrated } from './useHydrated.js'

// Start with the visitor's own country when we can tell from their clock.
function localPlace() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
  const zone = tz === 'Asia/Calcutta' ? 'Asia/Kolkata' : tz
  return places.find((p) => p.tz === zone)?.id
}

// State drives the page so choices respond at once. The URL follows, so a
// choice can be shared or reloaded.
export function useCoverFinder() {
  const hydrated = useHydrated()
  const [params, setParams] = useSearchParams()
  const [choice, setChoice] = useState({})

  const choose = (key) => (e) => {
    const { value } = e.target
    setChoice((c) => ({ ...c, [key]: value }))
    // Read the live URL: `params` is stale if both choices change before a render.
    const next = new URLSearchParams(window.location.search)
    next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const from = choice.from ?? (hydrated ? (params.get('from') ?? localPlace()) : null) ?? 'uae'
  const protect = choice.protect ?? (hydrated ? params.get('protect') : null)

  return {
    place: places.find((p) => p.id === from) ?? places[0],
    goal: goals.find((g) => g.id === protect) ?? goals[0],
    choose,
  }
}
