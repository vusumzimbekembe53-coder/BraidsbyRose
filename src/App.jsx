import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import FeaturedStyles from './sections/FeaturedStyles'
import Services from './sections/Services'
import About from './sections/About'
import Gallery from './sections/Gallery'
import Booking from './sections/Booking'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'

function App() {
  return (
    <div className="min-h-screen bg-[#FBF8F6] text-[#352927]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#754F49] focus:px-5 focus:py-3 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <FeaturedStyles />
        <Services />
        <About />
        <Gallery />
        <Booking />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App