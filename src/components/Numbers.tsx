import { motion } from 'motion/react'

const stats = [
  { value: '180', label: 'talks given' },
  { value: '31', label: 'countries' },
  { value: '140,000', label: 'people in the room' },
  { value: '62,000', label: 'books sold' },
]

export function Numbers() {
  return (
    <section className="border-y border-border bg-card/50 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-10 px-6 md:grid-cols-4 md:gap-8 md:px-10">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="text-center md:text-left"
          >
            <p className="font-syne text-4xl font-extrabold tracking-tight text-primary md:text-5xl lg:text-6xl">
              {stat.value}
            </p>
            <p className="mt-2 text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
