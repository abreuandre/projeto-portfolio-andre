'use client'

import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading label={t.about.label} title={t.about.title} />

      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground text-pretty">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 md:grid-cols-1">
          {t.about.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="font-heading text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
