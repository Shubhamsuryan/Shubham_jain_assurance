import { useSyncExternalStore } from 'react'
import { site } from '../data/site.js'

const MIN = 60_000
const IST_OFFSET = 330 * MIN // India has no daylight saving, so this is constant.

// Non-breaking space keeps "8:00 am" on one line.
const fmt = (date, timeZone) =>
  new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone })
    .format(date)
    .replace(/\s/g, '\u00a0')

// Today's opening and closing moments in India, expressed in `timeZone`.
export function officeHoursIn(timeZone, now) {
  const ist = new Date(now + IST_OFFSET)
  const at = ([h, m]) =>
    Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), h, m) - IST_OFFSET
  const open = at(site.hours.open)
  const close = at(site.hours.close)

  return {
    now: fmt(now, timeZone),
    open: fmt(open, timeZone).replace(':00', ''),
    close: fmt(close, timeZone).replace(':00', ''),
    isOpen: site.hours.days.includes(ist.getUTCDay()) && now >= open && now < close,
  }
}

function everyFewSeconds(callback) {
  const id = setInterval(callback, 10_000)
  return () => clearInterval(id)
}
const thisMinute = () => Math.floor(Date.now() / MIN) * MIN

// The current minute. Null while pre-building pages, when there is no visitor yet.
export const useNow = () => useSyncExternalStore(everyFewSeconds, thisMinute, () => null)
