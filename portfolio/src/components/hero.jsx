import { useEffect, useState } from 'react'
import { data } from '../data'

function useTyping(words) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    const delay = deleting ? 40 : 90
    const t = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1))
        if (text.length + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1200)
        }
      } else {
        setText(word.slice(0, text.length - 1))
        if (text.length - 1 === 0) {
          setDeleting(false)
          setI(i + 1)
        }
      }
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, words])

  return text
}

export default function Hero() {
  const typed = useTyping(data.titles)
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-2 text-sky-400">Hello, I am</p>
      <h1 className="text-5xl font-bold md:text-7xl">{data.name}</h1>
      <p className="mt-4 h-8 text-xl text-gray-300 md:text-2xl">
        {typed}<span className="animate-pulse">|</span>
      </p>
      <a
        href="#projects"
        className="mt-10 rounded-full border border-sky-400 px-6 py-2 text-sky-300 transition hover:bg-sky-400/20"
      >
        See my work
      </a>
    </section>
  )
}