import { motion } from 'motion/react'

export function Quote() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <motion.blockquote
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="max-w-4xl"
      >
        <p className="font-syne text-[clamp(24px,3.5vw,48px)] leading-[1.25] font-semibold tracking-[-0.02em] text-foreground">
          “She closed a conference of four thousand people and the corridor conversation afterwards was still about her talk two days later.”
        </p>
        <footer className="mt-8 text-sm text-muted-foreground">
          <cite className="not-italic">
            — Marta Lindqvist, Programme Director, Slush
          </cite>
        </footer>
      </motion.blockquote>
    </section>
  )
}
