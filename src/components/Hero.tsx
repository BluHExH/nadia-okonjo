import { motion } from 'motion/react'

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-16 md:px-10">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
n        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 text-[11px] font-medium tracking-[0.24em] text-primary uppercase md:mb-12"
      >
        Speaker · Advisor · Writer
      </motion.p>

      <div className="relative hidden w-full max-w-[1400px] md:block">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-0 text-center font-syne text-[clamp(56px,15vw,260px)] leading-[0.82] font-extrabold tracking-[-0.04em] text-foreground uppercase"
          >
            NADIA
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto -mt-[12vw] h-[58vh] w-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
            alt="Nadia Okonjo"
            className="h-full w-auto object-contain object-center"
            style={{
              maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
            }}
          />
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 -mt-[22vw] text-center font-syne text-[clamp(56px,15vw,260px)] leading-[0.82] font-extrabold tracking-[-0.04em] text-foreground uppercase"
          >
            OKONJO
          </motion.h1>
        </div>
      </div>

      <div className="flex w-full flex-col items-center md:hidden">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-center font-syne text-[56px] leading-[0.9] font-extrabold tracking-[-0.04em] text-foreground uppercase"
          >
            NADIA
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-center font-syne text-[56px] leading-[0.9] font-extrabold tracking-[-0.04em] text-foreground uppercase"
          >
            OKONJO
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 h-[42vh] w-full max-w-[280px]"
        >
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80"
            alt="Nadia Okonjo"
            className="h-full w-full object-cover object-top"
            style={{
              maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
            }}
          />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 max-w-xl text-center text-lg leading-relaxed font-light text-foreground/90 md:mt-14"
      >
        I help large organisations make decisions faster without making them worse.
      </motion.p>
    </section>
  )
}
