import { AwardGallery, CallBand, PageHead } from '../components/common.jsx'
import ReviewCTA from '../components/ReviewCTA.jsx'
import { usePageMeta } from '../lib/usePageMeta.js'

export default function Awards() {
  usePageMeta('Awards', 'Awards received by the JainAssure family, including TOT 2024 and first position across India with Tata AIG.')

  return (
    <>
      <PageHead
        title="Awards and recognition"
        text="Recognition from the insurers we work with, including LIC and Tata AIG."
      />
      <section className="section">
        <div className="container"><AwardGallery headingLevel="h2" priority /></div>
      </section>
      <ReviewCTA />
      <CallBand />
    </>
  )
}
