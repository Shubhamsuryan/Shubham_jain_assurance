import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ChatBot from './ChatBot.jsx'
import { ShieldClipDefs } from './Shield.jsx'

export default function Layout() {
  const { pathname } = useLocation()

  // Scroll to top on route change.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <ShieldClipDefs />
      {/* Remounting on navigation closes any open menu. */}
      <Navbar key={pathname} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ChatBot />
    </>
  )
}
