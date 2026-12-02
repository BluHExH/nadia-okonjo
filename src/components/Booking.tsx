import { motion } from 'motion/react'

export function Booking() {
  return (
    <section id="booking" className="bg-primary py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 font-syne text-[clamp(30px,4vw,60px)] font-semibold tracking-[-0.02em] text-primary-foreground"
        >
          Let’s talk about the room.
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg leading-relaxed font-light text-primary-foreground/90"
          >
            Tell me the date, the city, the audience size and what the previous speaker got wrong. That last one is genuinely the most useful thing you can include.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="mb-8 text-lg leading-relaxed font-light text-primary-foreground/90">
              Fees typically £8,000–£18,000 depending on travel and format. Reduced rates for education and non-profits, always.
            </p>
            <a
              href="mailto:hello@nadiaokonjo.com"
              className="inline-flex items-center justify-center rounded-full bg-background px-8 py-4 text-[12px] font-medium tracking-[0.2em] text-foreground uppercase transition-transform hover:scale-[1.03]"
            >
              hello@nadiaokonjo.com
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
