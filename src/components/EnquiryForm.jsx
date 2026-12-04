import { useState } from 'react'
import { site } from '../data/site.js'
import Icon from './Icon.jsx'

// ---------------------------------------------------------------------------
// Submission endpoint.
// Leave as '' to use the mailto fallback (opens the visitor's email client).
// To collect enquiries server-side, paste a form endpoint here, e.g. a
// Formspree URL: 'https://formspree.io/f/xxxxxxxx'. The form POSTs JSON to it.
// ---------------------------------------------------------------------------
const FORM_ENDPOINT = ''

const SERVICES = [
  'NRI Insurance',
  'Retail / Personal Insurance',
  'Corporate / Business Insurance',
  'Policy renewal',
  'Claim assistance',
  'Not sure — please advise',
]

const empty = { name: '', email: '', phone: '', service: '', message: '' }

export default function EnquiryForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // null | 'sending' | 'ok' | 'err'

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!values.name.trim()) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = 'Enter a valid email address.'
    if (!/^[\d\s+()-]{7,}$/.test(values.phone)) e.phone = 'Enter a valid phone number.'
    if (!values.service) e.service = 'Please choose a service.'
    if (values.message.trim().length < 10) e.message = 'Tell us a little more (min 10 characters).'
    return e
  }

  const sendMailto = () => {
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Service: ${values.service}`,
      '',
      values.message,
    ].join('\n')
    const url = `${site.emailHref}?subject=${encodeURIComponent(
      `Enquiry: ${values.service}`
    )}&body=${encodeURIComponent(body)}`
    window.location.href = url
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('sending')
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('ok')
        setValues(empty)
      } else {
        // No backend configured — hand off to the email client.
        sendMailto()
        setStatus('ok')
        setValues(empty)
      }
    } catch {
      setStatus('err')
    }
  }

  if (status === 'ok') {
    return (
      <div className="form-card">
        <div className="form__status form__status--ok" role="status">
          <Icon name="check-circle" size={20} />
          <span>
            Thank you — your enquiry has been sent. Our team will get back to you shortly.
          </span>
        </div>
        <button
          type="button"
          className="btn btn--ghost"
          style={{ marginTop: 16 }}
          onClick={() => setStatus(null)}
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form className="form form-card" onSubmit={handleSubmit} noValidate>
      <div className="form__row form__row--2">
        <Field label="Full name" name="name" value={values.name} onChange={update} error={errors.name} />
        <Field label="Email" name="email" type="email" value={values.email} onChange={update} error={errors.email} />
      </div>
      <div className="form__row form__row--2">
        <Field label="Phone / WhatsApp" name="phone" value={values.phone} onChange={update} error={errors.phone} />
        <div className={`field ${errors.service ? 'field--error' : ''}`}>
          <label htmlFor="service">Service of interest</label>
          <select id="service" name="service" value={values.service} onChange={update}>
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.service && <span className="field__error">{errors.service}</span>}
        </div>
      </div>
      <div className={`field ${errors.message ? 'field--error' : ''}`}>
        <label htmlFor="message">How can we help?</label>
        <textarea id="message" name="message" value={values.message} onChange={update} />
        {errors.message && <span className="field__error">{errors.message}</span>}
      </div>

      {status === 'err' && (
        <div className="form__status form__status--err" role="alert">
          <Icon name="shield" size={20} />
          <span>Something went wrong. Please try again, or reach us directly at {site.email}.</span>
        </div>
      )}

      <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : <>Submit enquiry <Icon name="send" size={17} /></>}
      </button>
      <p style={{ fontSize: '0.82rem', color: 'var(--muted)', margin: 0 }}>
        By submitting, you agree to be contacted about your enquiry. We never share your details.
      </p>
    </form>
  )
}

function Field({ label, name, value, onChange, error, type = 'text' }) {
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} />
      {error && <span className="field__error">{error}</span>}
    </div>
  )
}
