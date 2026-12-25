import { motion } from 'framer-motion'
import { data } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-10 text-3xl font-bold text-sky-400">Experience</h2>
      <div className="space-y-8 border-l border-sky-400/30 pl-6">
        {data.experience.map((e) => (
          <motion.div
            key={e.company}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-gray-100">
              {e.role}, {e.company}
            </h3>
            <p className="text-sm text-sky-300">{e.place} · {e.period}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-300">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}