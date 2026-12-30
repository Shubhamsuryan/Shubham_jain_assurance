import { useRef, useState } from 'react'
import { site, whatsappLink } from '../data/site.js'
import { covers } from '../data/covers.js'
import Icon from './Icon.jsx'

// ---------------------------------------------------------------------------
// Submission endpoint.
// While this is '', the form opens WhatsApp or the visitor's email app with
// the details filled in, and the visitor presses send there.
// To collect enquiries directly, paste a form endpoint, e.g. a Formspree URL:
// 'https://formspree.io/f/xxxxxxxx'. The form POSTs JSON to it.
// ---------------------------------------------------------------------------
const FORM_ENDPOINT = ''

const SERVICES = [
  'Not sure yet',
  'NRI insurance',
  ...covers.map((c) => c.name),
  'Group health for employees',
  'Policy renewal',
  'Help with a claim',
]

const validate = (v) => {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name so we know who to ask for.'
  if (v.phone.replace(/\D/g, '').length < 8) e.phone = 'Enter your full number, with the country code if you’re outside India.'
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Check the email address. It should look like name@example.com.'
  return e
}

const asText = (v) =>
  [
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    `About: ${v.service}`,
    v.message && `\n${v.message}`,
  ].filter(Boolean).join('\n')

export default function EnquiryForm({ service = SERVICES[0] }) {
  const [values, setValues] = useState({ name: '', phone: '', email: '', service, message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // null | sending | sent | whatsapp | email | error
  const formRef = useRef(null)

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setStatus(null)
      formRef.current.elements[first].focus()
      return
    }

    if (!FORM_ENDPOINT) {
      if (e.nativeEvent.submitter?.value === 'email') {
        window.location.href = `${site.emailHref}?subject=${encodeURIComponent(`Call back: ${values.service}`)}&body=${encodeURIComponent(asText(values))}`
        setStatus('email')
      } else {
        window.open(whatsappLink(`Please call me back.\n${asText(values)}`), '_blank', 'noopener')
        setStatus('whatsapp')
      }
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const field = (name) => ({
    id: `enquiry-${name}`,
    name,
    value: values[name],
    onChange: update,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `enquiry-${name}-error` : undefined,
  })

  return (
    <form className="form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <Field label="Your name" name="name" error={errors.name}>
        <input {...field('name')} type="text" autoComplete="name" />
      </Field>
      <Field label="Phone or WhatsApp number" name="phone" error={errors.phone}>
        <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 50 123 4567…" />
      </Field>
      <Field label="Email (optional)" name="email" error={errors.email}>
        <input {...field('email')} type="email" autoComplete="email" spellCheck={false} />
      </Field>
      <Field label="What’s it about?" name="service">
        <select {...field('service')}>
          {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Anything we should know? (optional)" name="message" wide>
        <textarea {...field('message')} rows="4" placeholder="Best time to call, ages of family members, current policies…" />
      </Field>

      <div className="form__foot">
        <div className="actions">
          {FORM_ENDPOINT ? (
            <button type="submit" className="btn btn--marigold" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Request a call back'}
            </button>
          ) : (
            <>
              <button type="submit" className="btn btn--marigold" value="whatsapp"><Icon name="whatsapp" size={20} /> Send on WhatsApp</button>
              <button type="submit" className="btn btn--outline" value="email"><Icon name="mail" size={20} /> Send by email</button>
            </>
          )}
        </div>
        <p className="form__status" role="status">
          {status === 'sent' && 'Request sent. We’ll call you back during office hours.'}
          {status === 'whatsapp' && 'WhatsApp is opening with your details filled in. Press send there to finish.'}
          {status === 'email' && 'Your email app is opening with your details filled in. Press send there to finish.'}
          {status === 'error' && `Your request didn’t go through. Try again, or call ${site.phone}.`}
        </p>
        <p className="form__note">We use your details only to reply to this request.</p>
      </div>
    </form>
  )
}

function Field({ label, name, error, wide, children }) {
  return (
    <div className={`field ${wide ? 'field--wide' : ''} ${error ? 'field--error' : ''}`}>
      <label htmlFor={`enquiry-${name}`}>{label}</label>
      {children}
      {error && <p className="field__error" id={`enquiry-${name}-error`}>{error}</p>}
    </div>
  )
}
