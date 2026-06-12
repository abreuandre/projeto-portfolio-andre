'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/components/language-provider'

export function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-border bg-background/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-heading text-lg font-bold uppercase tracking-widest text-foreground"
        >
          AA
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={toggleLang}
          aria-label="Toggle language"
          className="flex items-center gap-1 rounded-full border border-border px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-widest transition-colors hover:border-primary"
        >
          <span className={lang === 'pt' ? 'text-primary' : 'text-muted-foreground'}>
            PT
          </span>
          <span className="text-muted-foreground">/</span>
          <span className={lang === 'en' ? 'text-primary' : 'text-muted-foreground'}>
            EN
          </span>
        </button>
      </nav>
    </header>
  )
}
