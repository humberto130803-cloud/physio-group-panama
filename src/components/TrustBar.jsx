import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#1B3A5C] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {siteConfig.trust.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-4xl md:text-5xl font-bold text-white mb-2"
                style={{ fontFamily: 'Raleway, sans-serif' }}
              >
                {item.value}
              </div>
              <div
                className="text-blue-200 text-sm leading-snug"
                style={{ fontFamily: 'Source Sans 3, sans-serif' }}
              >
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
