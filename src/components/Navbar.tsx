import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#talks', label: 'Talks' },
  { href: '#work', label: 'Work' },
  { href: '#writing', label: 'Writing' },
  { href: '#about', label: 'About' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-colors duration-300 ${
          scrolled ? 'bg-background/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 md:px-10">
          <div className="flex w-full items-center justify-between md:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              className="text-foreground"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            <a
              href="mailto:hello@nadiaokonjo.com"
              className="rounded-full bg-primary px-5 py-2 text-[11px] font-medium tracking-[0.2em] text-primary-foreground uppercase"
            >
              Book me
            </a>
          </div>

          <nav className="hidden w-full items-center justify-end gap-10 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.24em] text-foreground/80 uppercase transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:hello@nadiaokonjo.com"
              className="rounded-full bg-primary px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] text-primary-foreground uppercase transition-transform hover:scale-[1.03]"
            >
              Book me
            </a>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col bg-background"
          >
            <div className="flex h-[72px] items-center justify-between px-6">
              <span className="text-[11px] tracking-[0.24em] text-muted-foreground uppercase">
                Menu
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-foreground"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-center justify-center gap-10">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="font-syne text-4xl font-semibold tracking-tight text-foreground"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="mailto:hello@nadiaokonjo.com"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-6 rounded-full bg-primary px-8 py-4 text-sm font-medium tracking-[0.2em] text-primary-foreground uppercase"
              >
                Book me
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
