import { motion } from 'motion/react'

export function Bio() {
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 font-syne text-[clamp(30px,4vw,60px)] font-semibold tracking-[-0.02em]"
      >
        About Nadia.
      </motion.h2>

      <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-card"
        >
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&q=80"
            alt="Nadia Okonjo portrait"
            className="h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <div className="space-y-6 text-lg leading-relaxed font-light text-foreground/90">
            <p>
              I spent eleven years inside large organisations watching good decisions die in committee. In 2021 I left to work on the problem from outside, and I have been doing it ever since.
            </p>
            <p>
              My work sits between organisational design and plain stubbornness. I am not a motivational speaker. I do not do fireside chats about resilience. I come with a method, and I expect the room to use it.
            </p>
            <p>
              I live in Lisbon, speak English, Portuguese and Igbo, and answer my own email.
            </p>
          </div>

          <a
            href="#"
            className="mt-10 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-primary uppercase transition-opacity hover:opacity-80"
          >
            Download press kit and photos
            <span>↓</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
