import { site } from '../data/site.js'
import { PageHead } from '../components/common.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import ReviewCTA from '../components/ReviewCTA.jsx'
import { usePageMeta } from '../lib/usePageMeta.js'

export default function Contact() {
  usePageMeta('Request a call back', `Call ${site.phone}, message us on WhatsApp or visit our office in Ghaziabad.`)

  return (
    <>
      <PageHead title="Request a call back" text="Tell us what you’d like to protect, or what’s gone wrong. We’ll call you during office hours." />

      <section className="section">
        <div className="container split split--top split--form-first">
          <EnquiryForm />
          <dl className="contact-list">
            <div><dt>Call</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={site.emailHref}>{site.email}</a></dd></div>
            <div>
              <dt>Visit</dt>
              <dd>
                {site.address}
                <br />
                <a className="text-link" href={site.mapHref} target="_blank" rel="noreferrer">Open in Google Maps</a>
              </dd>
            </div>
            <div><dt>Hours</dt><dd>{site.hoursLabel}</dd></div>
          </dl>
        </div>
      </section>

      <ReviewCTA />
    </>
  )
}
