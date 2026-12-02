import { motion } from 'motion/react'

const items = [
  {
    index: '01',
    title: 'Speaking',
    body: 'Keynotes and closing talks on decision-making, organisational speed and the cost of consensus. Around twenty a year, half of them in Europe.',
    link: { href: '#talks', label: 'See talks' },
  },
  {
    index: '02',
    title: 'Advising',
    body: 'Two-day workshops with leadership teams who are stuck between too much data and too little nerve. Six engagements a year, no more.',
    link: { href: '#work', label: 'How it works' },
  },
  {
    index: '03',
    title: 'Writing',
    body: 'A book, a fortnightly letter to 24,000 people, and occasional essays for people who pay properly.',
    link: { href: '#writing', label: 'Read the letter' },
  },
]

export function WhatIDo() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <div className="grid gap-16 md:grid-cols-3 md:gap-10">
        {items.map((item, i) => (
          <motion.div
            key={item.index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mb-4 block text-[11px] font-medium tracking-[0.24em] text-primary uppercase">
              {item.index}
            </span>
            <h3 className="mb-4 font-syne text-2xl font-semibold tracking-tight md:text-3xl">
              {item.title}
            </h3>
            <p className="mb-6 text-base leading-relaxed font-light text-muted-foreground">
              {item.body}
            </p>
            <a
              href={item.link.href}
              className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-foreground uppercase transition-colors hover:text-primary"
            >
              {item.link.label}
              <span className="text-primary">→</span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
