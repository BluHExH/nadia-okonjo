import { motion } from 'motion/react'

const projects = [
  {
    client: 'Deutsche Bahn',
    result: 'Cut a nine-week planning cycle to eleven days across four teams.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    alt: 'Conference stage with speaker and large audience',
  },
  {
    client: 'Monzo',
    result: 'Two-day decision workshop with the leadership team before a product reorganisation.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    alt: 'Boardroom workshop with sticky notes',
  },
  {
    client: 'The Economist',
    result: 'Closing keynote, Innovation Summit 2026.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    alt: 'Book cover on a desk',
  },
  {
    client: 'Shopify',
    result: 'Advisory retainer on internal decision frameworks, twelve months.',
    image: 'https://images.unsplash.com/photo-1590602844982-a9e1e2b2b7f0?w=800&q=80',
    alt: 'Podcast recording setup',
  },
]

export function SelectedWork() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 font-syne text-[clamp(30px,4vw,60px)] font-semibold tracking-[-0.02em]"
      >
        Recent <em className="not-italic text-primary">engagements</em>.
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {projects.map((project, i) => (
          <motion.article
            key={project.client}
            data-cursor="view"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="group cursor-none"
          >
            <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-lg bg-card">
              <img
                src={project.image}
                alt={project.alt}
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
            </div>
            <h3 className="mb-2 font-syne text-xl font-semibold tracking-tight">
              {project.client}
            </h3>
            <p className="text-base font-light text-muted-foreground">{project.result}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
