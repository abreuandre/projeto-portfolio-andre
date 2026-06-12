'use client'

import { Code2, Server } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'
import { skillGroups } from '@/lib/content'

function SkillColumn({
  icon,
  title,
  skills,
}: {
  icon: React.ReactNode
  title: string
  skills: string[]
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-md bg-primary/15 text-primary">
          {icon}
        </span>
        <h3 className="font-heading text-xl font-semibold uppercase tracking-wide">
          {title}
        </h3>
      </div>
      <ul className="flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-border bg-secondary px-4 py-2 font-mono text-xs tracking-wide text-secondary-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="scroll-mt-24 border-y border-border bg-background py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label={t.skills.label} title={t.skills.title} />
        <div className="grid gap-6 md:grid-cols-2">
          <SkillColumn
            icon={<Code2 className="size-5" />}
            title={t.skills.frontend}
            skills={skillGroups.frontend}
          />
          <SkillColumn
            icon={<Server className="size-5" />}
            title={t.skills.backend}
            skills={skillGroups.backend}
          />
        </div>
      </div>
    </section>
  )
}
