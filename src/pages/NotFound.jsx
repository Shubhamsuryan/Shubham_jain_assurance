import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '60svh' }}>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="lead" style={{ margin: '0 auto 24px', maxWidth: '44ch' }}>
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <Link to="/" className="btn btn--primary">Back to home</Link>
      </div>
    </section>
  )
}
