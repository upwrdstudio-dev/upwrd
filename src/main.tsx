import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, matchPath } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './Layout'
import './index.css'

type Loader = () => Promise<{ default: React.ComponentType }>

// The first page's code is loaded before React starts (see the end of this
// file), so the prerendered page is swapped straight for the live one with no
// blank frame in between. Every other page loads when it's needed.
const ready = new Map<Loader, React.ComponentType>()

// While a new version is being published, or in a tab left open since before
// it, a page's file can be missing. Reload once to pick up the new version.
const orReload = (load: Loader): Loader => () =>
  load().catch((error) => {
    const key = 'reloaded-at'
    if (Date.now() - Number(sessionStorage.getItem(key)) < 15_000) throw error
    sessionStorage.setItem(key, String(Date.now()))
    window.location.reload()
    return new Promise(() => {})
  })

const page = (load: Loader) => {
  const Lazy = lazy(orReload(load))
  return function Page() {
    const Component = ready.get(load) ?? Lazy
    return <Component />
  }
}

const loadHome: Loader = () => import('./pages/HomePage')
const loadWork: Loader = () => import('./pages/WorkPage')
const loadDesign: Loader = () => import('./pages/DesignPage')
const loadService: Loader = () => import('./pages/ServicePage')
const loadAbout: Loader = () => import('./pages/AboutPage')
const loadGuides: Loader = () => import('./pages/GuidesPage')
const loadGuide: Loader = () => import('./pages/GuidePage')
const loadNotFound: Loader = () => import('./pages/NotFoundPage')
// Concept sites render outside the UPWRD layout, so each looks like a
// standalone client website.
const loadOndeh: Loader = () => import('./concepts/OndehBakehouse')
const loadHalia: Loader = () => import('./concepts/HaliaHouse')
const loadNorthline: Loader = () => import('./concepts/NorthlineAdvisory')
const loadSebelas: Loader = () => import('./concepts/Sebelas')
// Drafts for businesses that haven't said yes: noindexed, and linked from nowhere.
const loadWengChoon: Loader = () => import('./drafts/WengChoon')

const pages: [string, Loader][] = [
  ['/', loadHome],
  ['/work', loadWork],
  ['/design', loadDesign],
  ['/services/:slug', loadService],
  ['/about', loadAbout],
  ['/guides', loadGuides],
  ['/guides/:slug', loadGuide],
  ['*', loadNotFound],
]
const concepts: [string, Loader][] = [
  ['/concepts/ondeh-bakehouse', loadOndeh],
  ['/concepts/halia-house', loadHalia],
  ['/concepts/northline-advisory', loadNorthline],
  ['/concepts/sebelas', loadSebelas],
  ['/draft/weng-choon-auto', loadWengChoon],
]

const pageRoutes = pages.map(([path, load]) => {
  const Page = page(load)
  return <Route key={path} path={path} element={<Page />} />
})
const conceptRoutes = concepts.map(([path, load]) => {
  const Page = page(load)
  return (
    <Route
      key={path}
      path={path}
      element={
        <Suspense fallback={<div className="min-h-screen bg-[#F4F2EC]" />}>
          <Page />
        </Suspense>
      }
    />
  )
})

function start() {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <HelmetProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>{pageRoutes}</Route>
            {conceptRoutes}
          </Routes>
        </BrowserRouter>
      </HelmetProvider>
    </React.StrictMode>,
  )

  // Warm the other main pages once the first one is idle, so navigation is instant.
  const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500))
  idle(() => [loadHome, loadWork, loadDesign, loadService, loadAbout].forEach((load) => load().catch(() => {})))
}

const [, first] = [...concepts, ...pages].find(([path]) => matchPath(path, window.location.pathname))!
orReload(first)().then(
  (m) => {
    ready.set(first, m.default)
    start()
  },
  // Still missing after a reload: leave the prerendered page up. Its text,
  // pictures and links all work without JavaScript.
  () => {},
)
