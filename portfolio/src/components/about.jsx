import { motion } from 'framer-motion'
import { data } from '../data'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-3xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="mb-6 text-3xl font-bold text-sky-400">About</h2>
        <p className="text-lg leading-relaxed text-gray-300">{data.about}</p>
      </motion.div>
    </section>
  )
}