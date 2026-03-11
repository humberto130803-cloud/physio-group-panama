import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between" style={{ height: '72px' }}>
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <img
            src="/logo.jpg"
            alt="Physio Group of Panama"
            className="w-10 h-10 rounded-lg object-cover"
          />
          <div>
            <span
              className={`font-heading font-bold text-sm leading-tight block transition-colors ${
                scrolled ? 'text-[#1B3A5C]' : 'text-white'
              }`}
              style={{ fontFamily: 'Raleway, sans-serif', letterSpacing: '0.02em' }}
            >
              Physio Group
            </span>
            <span
              className={`font-body text-xs block transition-colors ${
                scrolled ? 'text-[#2563EB]' : 'text-blue-200'
              }`}
              style={{ fontFamily: 'Source Sans 3, sans-serif', letterSpacing: '0.05em' }}
            >
              of Panama
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-[#2563EB] ${
                scrolled ? 'text-[#0F172A]' : 'text-white/90'
              }`}
              style={{ fontFamily: 'Raleway, sans-serif', letterSpacing: '0.03em' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href={siteConfig.whatsappMessage}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/30"
          style={{ fontFamily: 'Raleway, sans-serif' }}
        >
          Agenda tu cita
        </a>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-[#1B3A5C]' : 'text-white'
          }`}
          aria-label="Menú"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`block h-0.5 transition-all ${open ? 'rotate-45 translate-y-1.5' : ''} ${scrolled ? 'bg-[#1B3A5C]' : 'bg-white'}`} />
            <span className={`block h-0.5 transition-all ${open ? 'opacity-0' : ''} ${scrolled ? 'bg-[#1B3A5C]' : 'bg-white'}`} />
            <span className={`block h-0.5 transition-all ${open ? '-rotate-45 -translate-y-2.5' : ''} ${scrolled ? 'bg-[#1B3A5C]' : 'bg-white'}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/98 backdrop-blur-lg border-t border-gray-100"
          >
            <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-[#0F172A] text-base font-medium py-2 border-b border-gray-50 hover:text-[#2563EB] transition-colors"
                  style={{ fontFamily: 'Raleway, sans-serif' }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="bg-[#2563EB] text-white text-center font-semibold py-3 rounded-full mt-2 transition-all hover:bg-[#1d4ed8]"
                style={{ fontFamily: 'Raleway, sans-serif' }}
              >
                Agenda tu cita
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
