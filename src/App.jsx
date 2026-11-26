import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollToTop from './components/ScrollToTop'
import PromoBar from './components/PromoBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ApartmentDetailPage from './pages/ApartmentDetailPage'
import ApartmentsPage from './pages/ApartmentsPage'
import ContactPage from './pages/ContactPage'
import TerritorioPage from './pages/TerritorioPage'
import GalleryPage from './pages/GalleryPage'
import LocalGuidePage from './pages/LocalGuidePage'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize' })

function NoiseOverlay() {
  // SVG feTurbulence è molto costoso da renderizzare su mobile → solo desktop
  return (
    <div className="noise-overlay hidden md:block" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <NoiseOverlay />
      <ScrollToTop />
      <PromoBar />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/appartamenti" element={<ApartmentsPage />} />
        <Route path="/appartamenti/:slug" element={<ApartmentDetailPage />} />
        <Route path="/contatti" element={<ContactPage />} />
        <Route path="/territorio" element={<TerritorioPage />} />
        <Route path="/galleria" element={<GalleryPage />} />
        <Route path="/local-guide" element={<LocalGuidePage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}
