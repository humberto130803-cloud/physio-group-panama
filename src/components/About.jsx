import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main photo */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="/clinic-photo.jpg"
                alt="Physio Group of Panama — Clínica"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A5C]/50 to-transparent" />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-[#2563EB] text-white rounded-2xl p-6 shadow-2xl shadow-blue-500/30"
            >
              <div className="text-4xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>10+</div>
              <div className="text-blue-100 text-sm" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>Años cuidando<br />a la comunidad</div>
            </motion.div>
            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-[#DBEAFE] -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="text-[#2563EB] text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ fontFamily: 'Source Sans 3, sans-serif' }}
            >
              Quiénes somos
            </div>
            <h2
              className="text-4xl md:text-5xl font-light text-[#0F172A] leading-tight mb-6"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Tu bienestar es
              <br />
              <span className="font-bold text-[#1B3A5C]">nuestra misión</span>
            </h2>
            <p
              className="text-[#475569] text-lg leading-relaxed mb-6"
              style={{ fontFamily: 'Source Sans 3, sans-serif' }}
            >
              En <strong className="text-[#1B3A5C]">Physio Group of Panama</strong>, somos un equipo de fisioterapeutas apasionados ubicados en San Miguelito, comprometidos con devolverte la movilidad y la calidad de vida que mereces.
            </p>
            <p
              className="text-[#475569] text-lg leading-relaxed mb-8"
              style={{ fontFamily: 'Source Sans 3, sans-serif' }}
            >
              Combinamos técnicas terapéuticas de vanguardia con un trato humano y cercano. Cada plan de tratamiento es diseñado exclusivamente para ti, porque entendemos que cada paciente, cada cuerpo y cada historia es única.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 gap-4">
              {[
                { title: 'Evaluación personalizada', desc: 'Diagnóstico completo antes de iniciar cualquier tratamiento' },
                { title: 'Tecnología terapéutica', desc: 'Equipos de última generación para resultados óptimos' },
                { title: 'Seguimiento continuo', desc: 'Te acompañamos en cada etapa de tu recuperación' },
              ].map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-[#DBEAFE] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0F172A] mb-0.5" style={{ fontFamily: 'Raleway, sans-serif' }}>{v.title}</div>
                    <div className="text-[#475569] text-sm" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>{v.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
