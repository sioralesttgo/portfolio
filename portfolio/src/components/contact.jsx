import { data } from '../data'

export default function Contact() {
  const { email, github, linkedin } = data.contact
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h2 className="mb-6 text-3xl font-bold text-sky-400">Contact</h2>
      <p className="text-gray-300">Want to talk? Reach me here.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href={`mailto:${email}`} className="rounded-full border border-sky-400 px-6 py-2 text-sky-300 transition hover:bg-sky-400/20">Email</a>
        <a href={github} target="_blank" rel="noreferrer" className="rounded-full border border-sky-400 px-6 py-2 text-sky-300 transition hover:bg-sky-400/20">GitHub</a>
        <a href={linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-sky-400 px-6 py-2 text-sky-300 transition hover:bg-sky-400/20">LinkedIn</a>
      </div>
      <p className="mt-16 text-sm text-gray-500">Built by AI, under my strict supervision.</p>
    </section>
  )
}