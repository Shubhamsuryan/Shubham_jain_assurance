import { Link } from 'react-router-dom'
import { PageHead } from '../components/common.jsx'
import { usePageMeta } from '../lib/usePageMeta.js'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <PageHead title="This page isn’t here" text="It may have moved when we rebuilt the site. Everything we insure is listed on one page.">
      <Link to="/services" className="btn btn--marigold">See all insurance</Link>
      <Link to="/contact" className="btn btn--outline">Contact us</Link>
    </PageHead>
  )
}
