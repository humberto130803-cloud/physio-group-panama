import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaStar } from 'react-icons/fa'

export default function Reviews() {
  return (
    <section id="testimonios" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div
            className="text-[#2563EB] text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ fontFamily: 'Source Sans 3, sans-serif' }}
          >
            Testimonios
          </div>
          <h2
            className="text-4xl md:text-5xl font-light text-[#0F172A] leading-tight"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Lo que dicen
            <br />
            <span className="font-bold text-[#1B3A5C]">nuestros pacientes</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {siteConfig.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-[#E2E8F0] hover:shadow-lg transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <FaStar key={j} className="text-[#D4A849] text-sm" />
                ))}
              </div>

              {/* Quote mark */}
              <div
                className="text-6xl leading-none text-[#DBEAFE] font-serif mb-2 -mt-2"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                &#8220;
              </div>

              {/* Text */}
              <p
                className="text-[#334155] text-base leading-relaxed mb-6 -mt-4"
                style={{ fontFamily: 'Source Sans 3, sans-serif' }}
              >
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1B3A5C] flex items-center justify-center text-white font-bold text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-[#0F172A] text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>
                    {t.name}
                  </div>
                  <div className="text-[#94A3B8] text-xs" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
                    {t.detail}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-[#94A3B8] text-xs mt-8"
          style={{ fontFamily: 'Source Sans 3, sans-serif' }}
        >
          * Testimonios de ejemplo. Serán reemplazados con reseñas reales de pacientes.
        </motion.p>
      </div>
    </section>
  )
}
