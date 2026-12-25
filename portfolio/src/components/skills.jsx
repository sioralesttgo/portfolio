import { motion } from 'framer-motion'
import { data } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-10 text-3xl font-bold text-sky-400">Skills</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(data.skills).map(([group, items]) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur"
          >
            <h3 className="mb-3 font-semibold text-gray-100">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span key={s} className="rounded-full bg-sky-400/10 px-3 py-1 text-sm text-sky-300">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}