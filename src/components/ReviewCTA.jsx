import { QRCodeSVG } from 'qrcode.react'
import { site } from '../data/site.js'
import Icon from './Icon.jsx'

// Google review link + scannable QR code for in-person / print / WhatsApp use.
export default function ReviewCTA() {
  return (
    <div className="review-card">
      <div className="qr-box">
        <QRCodeSVG
          value={site.googleReviewUrl}
          size={132}
          level="M"
          bgColor="#ffffff"
          fgColor="#0f2a56"
          aria-label="QR code linking to our Google review page"
        />
      </div>
      <div>
        <p className="eyebrow">Loved working with us?</p>
        <h3 style={{ marginBottom: 8 }}>Leave us a Google review</h3>
        <p style={{ color: 'var(--muted)' }}>
          Scan the code or tap the button to share your experience. Your feedback
          helps other families and businesses find trusted insurance advice.
        </p>
        <a
          href={site.googleReviewUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn--gold"
          style={{ marginTop: 8 }}
        >
          <Icon name="star" size={17} /> Write a review
        </a>
      </div>
    </div>
  )
}
