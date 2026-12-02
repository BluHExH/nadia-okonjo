import { motion } from 'motion/react'

const essays = [
  { title: 'The Consensus Tax', pub: 'Book, Penguin Business', year: '2025' },
  { title: 'Your strategy deck is a coping mechanism', pub: 'Financial Times', year: '2026' },
  { title: 'Speed is a culture problem, not a process one', pub: 'Wired', year: '2026' },
  { title: 'What I got wrong about flat teams', pub: 'Personal essay', year: '2025' },
  { title: 'The case against the quarterly cycle', pub: 'The Economist', year: '2025' },
  { title: 'How to disagree in writing', pub: 'Personal essay', year: '2024' },
]

export function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-10 text-[11px] font-medium tracking-[0.24em] text-primary uppercase"
      >
        Selected Writing
      </motion.p>

      <ul className="space-y-0">
        {essays.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="flex flex-col border-t border-border py-6 md:flex-row md:items-baseline md:justify-between md:gap-8"
          >
            <h3 className="font-syne text-lg font-semibold tracking-tight md:text-xl">
              {item.title}
            </h3>
            <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground md:mt-0">
              <span>{item.pub}</span>
              <span className="text-primary/80">{item.year}</span>
            </div>
          </motion.li>
        ))}
        <div className="border-t border-border" />
      </ul>
    </section>
  )
}
