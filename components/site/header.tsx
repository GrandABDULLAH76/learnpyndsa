'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './theme-toggle'

const NAV = [
  { href: '/learn/python', label: 'Python' },
  { href: '/cpp', label: 'C++' },
  { href: '/learn/dsa', label: 'DSA' },
  { href: '/practice', label: 'Practice' },
  { href: '/projects', label: 'Projects' },
  { href: '/playground', label: 'Playground' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/cheatsheets', label: 'Cheatsheets' },
]

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight" aria-label="Forge home">
      <span className="flex size-7 items-center justify-center rounded-md bg-primary font-mono text-sm text-primary-foreground" aria-hidden="true">
        {'>_'}
      </span>
      <span className="text-lg">Forge</span>
    </Link>
  )
}

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                  active && 'bg-muted font-medium text-foreground',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-search'))}
            aria-label="Search (Ctrl+K)"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <Search className="size-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded bg-muted px-1 font-mono text-[0.65rem] xl:inline">⌘K</kbd>
          </button>
          <ThemeToggle />
          <Link
            href="/progress"
            className="hidden h-8 items-center rounded-lg border border-border px-3 text-sm font-medium transition hover:bg-muted sm:inline-flex"
          >
            Progress
          </Link>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md hover:bg-muted lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background px-4 py-3 lg:hidden">
          <ul className="grid gap-1">
            {[...NAV, { href: '/progress', label: 'My progress' }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm hover:bg-muted"
                  aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
