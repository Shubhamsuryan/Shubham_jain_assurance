import { site } from '../data/site.js'
import { PageHead, SectionHead } from '../components/common.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import ReviewCTA from '../components/ReviewCTA.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'

const INFO = [
  { ic: 'phone', lbl: 'Phone', val: site.phone, href: site.phoneHref },
  { ic: 'chat', lbl: 'WhatsApp', val: site.whatsapp, href: site.whatsappHref, external: true },
  { ic: 'mail', lbl: 'Email', val: site.email, href: site.emailHref },
  { ic: 'map-pin', lbl: 'Office', val: site.address },
]

export default function Contact() {
  return (
    <>
      <PageHead
        crumb="Contact"
        title="Get in touch"
        subtitle="Tell us what you need and we'll get back to you — whether you're in India or anywhere in the world."
      />

      <section className="section">
        <div className="container contact-grid">
          {/* Contact info */}
          <Reveal>
            <SectionHead eyebrow="Reach us" title="We're here to help" />
            <ul className="info-list">
              {INFO.map((item) => (
                <li key={item.lbl}>
                  <span className="ico"><Icon name={item.ic} size={22} /></span>
                  <span>
                    <span className="lbl">{item.lbl}</span>
                    <br />
                    {item.href ? (
                      <a
                        className="val"
                        href={item.href}
                        {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      >
                        {item.val}
                      </a>
                    ) : (
                      <span className="val">{item.val}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            {/* Map */}
            <div style={{ marginTop: 30 }}>
              {site.mapEmbedUrl ? (
                <iframe
                  title="Our location on Google Maps"
                  src={site.mapEmbedUrl}
                  width="100%"
                  height="280"
                  style={{ border: 0, borderRadius: 'var(--radius)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="illus" style={{ minHeight: 240 }}>
                  <span className="illus__badge"><Icon name="map-pin" size={54} /></span>
                  <span className="illus__note">Google Maps embed goes here — add the embed URL to <code>site.mapEmbedUrl</code></span>
                </div>
              )}
            </div>
          </Reveal>

          {/* Enquiry form */}
          <Reveal delay={120}>
            <SectionHead eyebrow="Enquiry" title="Send us a message" />
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <section className="section--tight section--alt">
        <div className="container" style={{ maxWidth: 840 }}>
          <Reveal><ReviewCTA /></Reveal>
        </div>
      </section>
    </>
  )
}
