import { Link } from 'react-router-dom'
import { awards, milestones } from '../data/content.js'
import { CallBand, PageHead } from '../components/common.jsx'
import Photo from '../components/Photo.jsx'
import { usePageMeta } from '../lib/usePageMeta.js'

const VALUES = [
  { t: 'We recommend what you need', d: 'Not the policy that pays us most. We compare insurers and tell you what each plan leaves out.' },
  { t: 'We’re there when you claim', d: 'Selling a policy is the easy part. We help with the documents and follow up with the insurer.' },
  { t: 'You know what you’re paying for', d: 'No hidden fees or extras, and no jargon you have to look up.' },
]

export default function About() {
  usePageMeta('About us', 'JainAssure is a family insurance business in Ghaziabad, advising families, companies and NRIs since 1984.')
  const photo = awards[0]

  return (
    <>
      <PageHead
        title="One family’s promise, kept since 1984"
        text="We help people protect their families, their work and their plans, and we stay with them when something goes wrong."
      />

      <section className="section">
        <div className="container split split--top">
          <div className="prose">
            <h2>How it started</h2>
            <p>
              Puneet Jain’s father founded the business in 1984, when insurance was sold door to door and trust
              was everything. His idea was simple: explain cover plainly, recommend only what a family needs, and
              be there when they claim.
            </p>
            <p>
              Individual policies led to work with local companies. Then clients began moving abroad and asked us
              to keep looking after things at home, so we built a service for NRIs.
            </p>
            <p>
              You can now reach us on WhatsApp and sign documents online. The person who answers still knows your
              policies.
            </p>
          </div>
          <figure className="photo">
            <Photo src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} small={photo.small} sizes="(max-width: 760px) 260px, 600px" />
            <figcaption>{photo.title}, LIC Meerut Division. <Link to="/awards">See all awards</Link></figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <h2>Four decades of growing with our clients</h2>
          <ol className="timeline">
            {milestones.map((m) => (
              <li key={m.year}>
                <h3>{m.year}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container story">
          <h2>What you can expect from us</h2>
          <dl className="defs">
            {VALUES.map((v) => (
              <div key={v.t}>
                <dt>{v.t}</dt>
                <dd>{v.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CallBand title="Already have policies? Let us look." text="We’ll review what you have, point out gaps and overlaps, and leave the decision to you." />
    </>
  )
}
