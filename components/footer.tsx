'use client'

import { useLanguage } from '@/components/language-provider'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <span className="font-heading text-base font-bold uppercase tracking-widest">
          André Abreu
        </span>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          © {year} — {t.footer.rights}
        </p>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {t.footer.built}
        </p>
      </div>
    </footer>
  )
}
