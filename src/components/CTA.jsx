import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-24 bg-[#1B3A5C] overflow-hidden isolate relative" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#2563EB]/20 blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#D4A849]/10 blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ fontFamily: 'Source Sans 3, sans-serif' }}
          >
            ¿Listo para recuperarte?
          </div>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-6"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Tu recuperación
            <br />
            <span className="font-bold">comienza hoy.</span>
          </h2>
          <p
            className="text-blue-200 text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: 'Source Sans 3, sans-serif' }}
          >
            No esperes más para vivir sin dolor. Contáctanos ahora y agenda tu primera consulta de evaluación. Estamos aquí para ayudarte.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-3 bg-[#D4A849] hover:bg-[#c49938] text-[#0F172A] font-bold text-base px-10 py-4 rounded-full transition-all duration-200 hover:shadow-2xl hover:shadow-yellow-500/30"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agenda tu cita gratis
            </motion.a>
            <motion.a
              href={`tel:${siteConfig.phone}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-base px-10 py-4 rounded-full transition-all duration-200"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Llamar ahora
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
