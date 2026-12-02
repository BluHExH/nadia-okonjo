import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const talks = [
  {
    title: 'The Consensus Tax',
    description: 'Why agreement costs more than conflict, and how to price it.',
    venue: 'Web Summit, Lisbon',
    thumb: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=70',
  },
  {
    title: 'Deciding at Speed',
    description: 'A practical method for making reversible decisions in under an hour.',
    venue: 'SXSW, Austin',
    thumb: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&q=70',
  },
  {
    title: 'The Meeting That Should Have Been Three',
    description: 'On organisational scar tissue and how to cut it.',
    venue: 'Slush, Helsinki',
    thumb: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&q=70',
  },
  {
    title: 'Nobody Reads the Strategy',
    description: 'What leaders think they communicated versus what landed.',
    venue: 'Nordea Leadership Summit, Stockholm',
    thumb: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=70',
  },
]

export function Talks() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  return (
    <section id="talks" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 font-syne text-[clamp(30px,4vw,60px)] font-semibold tracking-[-0.02em]"
      >
        What I speak about.
      </motion.h2>

      <div className="relative space-y-0">
        {talks.map((talk, i) => (
          <motion.a
            key={talk.title}
            href="#booking"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onMouseMove={(e) => {
              setMousePos({ x: e.clientX, y: e.clientY })
            }}
            className="group relative flex flex-col border-t border-border py-8 transition-colors md:flex-row md:items-baseline md:gap-8 md:py-10"
          >
            <div className="flex flex-1 items-start gap-4 md:items-center">
              <motion.span
                className="mt-1 text-primary md:mt-0"
                whileHover={{ x: 10 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-2.5" />
              </motion.span>
              <div className="flex-1">
                <h3 className="font-syne text-xl font-semibold tracking-tight transition-transform group-hover:translate-x-1.5 md:text-2xl lg:text-3xl">
                  {talk.title}
                </h3>
                <p className="mt-2 max-w-xl text-base font-light text-muted-foreground">
                  {talk.description}
                </p>
              </div>
            </div>
            <span className="mt-3 ml-9 text-[11px] font-medium tracking-[0.15em] text-muted-foreground uppercase md:mt-0 md:ml-0 md:shrink-0">
              {talk.venue}
            </span>
          </motion.a>
        ))}
        <div className="border-t border-border" />
      </div>

      {hovered !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="pointer-events-none fixed z-50 hidden h-40 w-56 overflow-hidden rounded-lg shadow-2xl md:block"
          style={{
            left: mousePos.x + 24,
            top: mousePos.y - 80,
          }}
        >
          <img
            src={talks[hovered].thumb}
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>
      )}
    </section>
  )
}
