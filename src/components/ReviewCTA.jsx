import { Suspense, lazy } from 'react'
import { site } from '../data/site.js'

// Loaded only when there is a link to encode.
const QRCode = lazy(() => import('qrcode.react').then((m) => ({ default: m.QRCodeSVG })))

// Google review link with a QR code for print and in-person use.
// Shows nothing until site.googleReviewUrl is filled in.
export default function ReviewCTA() {
  if (!site.googleReviewUrl) return null

  return (
    <section className="section section--mist">
      <div className="container review">
        <div className="review__code">
          <Suspense fallback={null}>
            <QRCode value={site.googleReviewUrl} size={132} level="M" bgColor="#ffffff" fgColor="#0a1a44" title="QR code for our Google review page" />
          </Suspense>
        </div>
        <div>
          <h2>Are we looking after you well?</h2>
          <p>Scan the code or use the button to tell others about your experience on Google.</p>
          <a href={site.googleReviewUrl} target="_blank" rel="noreferrer" className="btn btn--navy">Write a Google review</a>
        </div>
      </div>
    </section>
  )
}
