'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'

export function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading label={t.projects.label} title={t.projects.title} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {t.projects.items.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/60"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={project.image || '/placeholder.svg'}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-heading text-xl font-semibold uppercase tracking-wide">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary transition-transform hover:translate-x-0.5"
              >
                {t.projects.viewProject}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
