'use client'

import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="telemetry-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[1.3fr_1fr] md:items-center">
        <div>
          <div className="mb-6 flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t.hero.available}
            </span>
          </div>

          <p className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-primary">
            {t.hero.role}
          </p>

          <h1 className="font-heading text-6xl font-bold uppercase leading-[0.9] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            André
            <br />
            <span className="font-serif font-normal italic lowercase tracking-normal text-primary">
              Abreu
            </span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            {t.hero.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              {t.hero.cta}
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
            >
              {t.hero.ctaContact}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rounded-2xl border border-primary/30" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              src="/images/andre-portrait.png"
              alt="André Abreu"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-border/50 bg-background/70 px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground backdrop-blur">
              <span>Full-Stack</span>
              <span className="text-primary">PT / EN</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted-foreground md:block"
      >
        <ArrowDown className="size-5" />
      </a>
    </section>
  )
}
