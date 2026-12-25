import { motion } from 'framer-motion'
import { data } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-10 text-3xl font-bold text-sky-400">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {data.projects.map((p) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, boxShadow: '0 0 30px rgba(56,189,248,0.35)' }}
            transition={{ duration: 0.4 }}
            className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <h3 className="text-xl font-semibold text-gray-100">{p.name}</h3>
            <p className="mt-2 text-gray-300">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="rounded-full bg-sky-400/10 px-3 py-1 text-xs text-sky-300">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5 flex gap-4">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:underline"
                >
                  View on GitHub
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  Live Demo
                </a>
              )}
              {!p.github && !p.demo && (
                <span className="text-sm italic text-gray-500">Stay tuned...</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}