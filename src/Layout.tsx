import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToHash from './components/ScrollToHash'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function Layout() {
  return (
    <div className="site min-h-screen">
      <ScrollToHash />
      <Nav />
      <main>
        <Suspense fallback={<div className="min-h-[100svh] bg-white" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
