import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#F8FAFC]">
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
            Ubicación y horarios
          </div>
          <h2
            className="text-4xl md:text-5xl font-light text-[#0F172A] leading-tight"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Visítanos en
            <br />
            <span className="font-bold text-[#1B3A5C]">San Miguelito</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="text-[#2563EB] text-lg" />
                </div>
                <div>
                  <div className="font-bold text-[#0F172A] mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>Dirección</div>
                  <div className="text-[#475569]" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
                    San Miguelito, Provincia de Panamá
                  </div>
                  <a
                    href="https://maps.google.com/?q=San+Miguelito+Panama"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] text-sm mt-1 inline-block hover:underline"
                    style={{ fontFamily: 'Source Sans 3, sans-serif' }}
                  >
                    Ver en Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] flex items-center justify-center flex-shrink-0">
                  <FiPhone className="text-[#2563EB] text-lg" />
                </div>
                <div>
                  <div className="font-bold text-[#0F172A] mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>Teléfono / WhatsApp</div>
                  <a
                    href={siteConfig.whatsappMessage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#475569] hover:text-[#2563EB] transition-colors"
                    style={{ fontFamily: 'Source Sans 3, sans-serif' }}
                  >
                    {siteConfig.whatsapp}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] flex items-center justify-center flex-shrink-0">
                  <FiClock className="text-[#2563EB] text-lg" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-[#0F172A] mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>Horarios</div>
                  <div className="flex flex-col gap-2">
                    {siteConfig.hours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span className="text-[#475569] font-medium" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
                          {h.day}
                        </span>
                        <span
                          className={`${h.time === 'Cerrado' ? 'text-red-400' : h.time === 'Por confirmar' ? 'text-[#94A3B8]' : 'text-[#0F172A] font-semibold'}`}
                          style={{ fontFamily: 'Source Sans 3, sans-serif' }}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[#94A3B8] text-xs mt-3" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
                    * Contacta por WhatsApp para confirmar horarios.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm min-h-[500px]"
          >
            <iframe
              title="Physio Group of Panama — Ubicación"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125464.07!2d-79.568!3d9.035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f45c6c3d09%3A0xd4ca50b7c44a4ee5!2sSan%20Miguelito%2C%20Panam%C3%A1!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
