const logos = [
  'Wired',
  'Shopify',
  'The Economist',
  'Nordea',
  'SXSW',
  'Deutsche Bahn',
  'Monzo',
  'Web Summit',
  'Financial Times',
  'Slush',
]

export function LogoMarquee() {
  const items = [...logos, ...logos]

  return (
    <section className="border-y border-border py-8 overflow-hidden">
      <div className="relative flex">
        <div className="animate-marquee flex shrink-0 items-center gap-16 pr-16">
          {items.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="text-sm font-medium tracking-[0.2em] text-foreground/55 uppercase whitespace-nowrap transition-opacity duration-300 hover:text-foreground hover:opacity-100"
              style={{ opacity: 0.55 }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
