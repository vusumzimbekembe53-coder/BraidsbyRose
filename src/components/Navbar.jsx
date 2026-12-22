import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const WHATSAPP_NUMBER = '27752605049'

const bookingMessage = encodeURIComponent(
  "Hello Rose! I'd love to book a hairstyle appointment. Please share your available dates and times."
)

const bookingLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${bookingMessage}`

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Hairstyles', href: '#hairstyles' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Gallery', href: '#gallery' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="relative z-50 w-full bg-[#FBF8F6]">
      <nav
        aria-label="Main navigation"
        className="container flex h-[90px] items-center justify-between"
      >

        {/* Brand */}
        <a
          href="#home"
          aria-label="Braids by Rose Hair Studio - Home"
          className="flex flex-col leading-none"
        >
          <span
            aria-hidden="true"
            className="serif-font text-[27px] font-semibold tracking-[-1px] text-[#352927]"
          >
            BRAIDS <span className="text-[#C18E88]">BY</span> ROSE
          </span>

          <span
            aria-hidden="true"
            className="mt-2 text-[9px] tracking-[4px] text-[#986B66]"
          >
            HAIR STUDIO
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[12px] font-medium tracking-[0.5px] text-[#857773] transition-colors duration-300 hover:text-[#C18E88]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop booking */}
        <a
          href={bookingLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a hairstyle appointment with Braids by Rose on WhatsApp"
          className="hidden min-h-[48px] items-center justify-center gap-3 rounded-full border border-[#352927] bg-[#352927] px-6 py-3 text-[11px] font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#986B66] hover:bg-[#986B66] lg:flex"
        >
          Book Appointment
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D8D0] text-[#352927] transition-colors duration-300 hover:bg-[#F0DDD9] lg:hidden"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-[#E8D8D0] bg-[#FBF8F6] lg:hidden"
          >
            <div className="container flex flex-col gap-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="serif-font text-xl text-[#352927] transition-colors duration-300 hover:text-[#986B66]"
                >
                  {link.name}
                </a>
              ))}

              <a
                href={bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-[#352927] bg-[#352927] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#986B66]"
              >
                Book Appointment
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar