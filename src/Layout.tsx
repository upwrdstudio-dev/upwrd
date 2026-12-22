import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToHash from './components/ScrollToHash'
import BackToTop from './components/BackToTop'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function Layout() {
  return (
    // Visitors who ask their device for less motion get fades instead of movement.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <ScrollToHash />
        <Nav />
        <main>
          <Suspense fallback={<div className="min-h-[100svh] bg-ink" />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
        <WhatsAppFloat />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
