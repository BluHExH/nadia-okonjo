export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:px-10 md:text-left">
        <span className="text-[11px] font-medium tracking-[0.2em] text-foreground uppercase">
          NADIA OKONJO
        </span>
        <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
          <a
            href="mailto:hello@nadiaokonjo.com"
            className="transition-colors hover:text-primary"
          >
            hello@nadiaokonjo.com
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-primary"
          >
            LinkedIn
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-primary"
          >
            Instagram
          </a>
        </div>
        <span className="text-[11px] tracking-[0.15em] text-muted-foreground">
          © 2026
        </span>
      </div>
    </footer>
  )
}
