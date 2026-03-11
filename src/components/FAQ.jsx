import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FiPlus, FiMinus } from 'react-icons/fi'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border border-[#E2E8F0] rounded-2xl overflow-hidden bg-white"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left hover:bg-[#F8FAFC] transition-colors"
      >
        <span
          className={`font-semibold text-base transition-colors ${open ? 'text-[#2563EB]' : 'text-[#0F172A]'}`}
          style={{ fontFamily: 'Raleway, sans-serif' }}
        >
          {item.question}
        </span>
        <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${open ? 'bg-[#2563EB] text-white rotate-0' : 'bg-[#F0F4F8] text-[#475569]'}`}>
          {open ? <FiMinus className="text-sm" /> : <FiPlus className="text-sm" />}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="px-7 pb-5 text-[#475569] text-base leading-relaxed border-t border-[#F0F4F8]"
              style={{ fontFamily: 'Source Sans 3, sans-serif' }}
            >
              <div className="pt-4">{item.answer}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div
            className="text-[#2563EB] text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ fontFamily: 'Source Sans 3, sans-serif' }}
          >
            Preguntas frecuentes
          </div>
          <h2
            className="text-4xl md:text-5xl font-light text-[#0F172A] leading-tight"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Resolvemos tus
            <br />
            <span className="font-bold text-[#1B3A5C]">dudas</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
