import { siteConfig } from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0F2440] text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Physio Group of Panama" className="w-10 h-10 rounded-lg object-cover" />
              <div>
                <div className="font-bold text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>Physio Group</div>
                <div className="text-blue-300 text-xs" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>of Panama</div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
              Clínica de fisioterapia en San Miguelito, comprometida con tu recuperación y bienestar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-blue-300" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Navegación
            </h4>
            <nav className="flex flex-col gap-2.5">
              {[
                ['Inicio', '#inicio'],
                ['Servicios', '#servicios'],
                ['Nosotros', '#nosotros'],
                ['Testimonios', '#testimonios'],
                ['Contacto', '#contacto'],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="text-blue-200 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: 'Source Sans 3, sans-serif' }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-blue-300" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Contacto
            </h4>
            <div className="flex flex-col gap-3 text-sm" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
              <div className="text-blue-200">
                <span className="text-white font-medium">Dirección:</span><br />
                San Miguelito, Provincia de Panamá
              </div>
              <div className="text-blue-200">
                <span className="text-white font-medium">Teléfono:</span><br />
                {siteConfig.phone}
              </div>
              <div className="text-blue-200">
                <span className="text-white font-medium">WhatsApp:</span><br />
                <a
                  href={siteConfig.whatsappMessage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.whatsapp}
                </a>
              </div>
              <div className="text-blue-200">
                <span className="text-white font-medium">Miércoles:</span><br />
                7:00 a.m. – 6:00 p.m.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-xs text-center" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
            © {year} Physio Group of Panama. Todos los derechos reservados.
          </p>
          <p className="text-blue-400 text-xs text-center" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-200 hover:text-white transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
