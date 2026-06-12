'use client'

import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'

export function Experience() {
  const { t } = useLanguage()

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-border bg-background py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label={t.experience.label} title={t.experience.title} />

        <ol className="relative border-l border-border">
          {t.experience.items.map((item, index) => (
            <li key={index} className="relative mb-10 pl-8 last:mb-0">
              <span
                className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-background bg-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-heading text-xl font-semibold uppercase tracking-wide">
                  {item.role}
                </h3>
                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {item.company}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground text-pretty">
                {item.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
