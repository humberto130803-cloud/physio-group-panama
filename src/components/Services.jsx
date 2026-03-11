import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import {
  FaUserMd, FaBandAid, FaRunning, FaBolt,
  FaTape, FaBone, FaHandHoldingHeart, FaWaveSquare, FaRegHospital
} from 'react-icons/fa'

const iconMap = {
  FaUserMd: FaUserMd,
  FaBandAid: FaBandAid,
  FaRunning: FaRunning,
  FaSpine: FaRegHospital,
  FaBolt: FaBolt,
  FaWaveSquare: FaWaveSquare,
  FaTape: FaTape,
  FaHandsHelping: FaHandHoldingHeart,
  FaBone: FaBone,
}

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#F8FAFC]">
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
            Nuestros tratamientos
          </div>
          <h2
            className="text-4xl md:text-5xl font-light text-[#0F172A] leading-tight"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Servicios diseñados
            <br />
            <span className="font-bold text-[#1B3A5C]">para tu recuperación</span>
          </h2>
          <p
            className="text-[#475569] text-lg mt-4 max-w-2xl mx-auto"
            style={{ fontFamily: 'Source Sans 3, sans-serif' }}
          >
            Ofrecemos una amplia gama de tratamientos terapéuticos, todos adaptados a las necesidades individuales de cada paciente.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaUserMd
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-2xl p-7 border border-[#E2E8F0] hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DBEAFE] group-hover:bg-[#2563EB] flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon className="text-[#2563EB] group-hover:text-white text-xl transition-colors duration-300" />
                </div>
                <h3
                  className="font-bold text-[#0F172A] text-lg mb-3"
                  style={{ fontFamily: 'Raleway, sans-serif' }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#475569] text-sm leading-relaxed"
                  style={{ fontFamily: 'Source Sans 3, sans-serif' }}
                >
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1B3A5C] hover:bg-[#0F2440] text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Consulta sobre un tratamiento
          </a>
        </motion.div>
      </div>
    </section>
  )
}
