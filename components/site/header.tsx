'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { streak, useProgress } from '@/lib/progress'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './theme-toggle'

const PRIMARY_NAV = [
  { href: '/learn/python', label: 'Python', dot: 'bg-python' },
  { href: '/cpp', label: 'C++', dot: 'bg-cpp' },
  { href: '/learn/dsa', label: 'DSA', dot: 'bg-dsa' },
  { href: '/practice', label: 'Practice' },
  { href: '/projects', label: 'Projects' },
  { href: '/playground', label: 'Playground' },
]

const MORE_NAV = [
  { href: '/studio', label: '3D DSA Studio', desc: 'Interactive 3D viewport & C++ tracer' },
  { href: '/learn/dsa/visualizers', label: 'Visualizers Lab', desc: '14 interactive algorithm demos' },
  { href: '/quiz', label: 'Mock Quiz', desc: '10-question randomized self-test' },
  { href: '/roadmap', label: 'Roadmap', desc: 'Beginner to advanced study order' },
  { href: '/cheatsheets', label: 'Cheatsheets', desc: 'Python, C++20 & Big-O quick ref' },
]

export function BrandMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#14181F" />
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="9.25" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" />
      <path d="M9.5 26.5L18 9L26.5 26.5" stroke="#F8FAFC" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.8 20.4H23.2" stroke="#8B5CF6" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="18" cy="9" r="2.8" fill="#3B82F6" />
      <circle cx="9.5" cy="26.5" r="2.5" fill="#8B5CF6" />
      <circle cx="26.5" cy="26.5" r="2.5" fill="#F59E0B" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2.5 font-semibold tracking-tight" aria-label="Axon home">
      <BrandMark className="size-8 drop-shadow-sm transition-transform duration-200 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="text-[1.125rem] font-bold tracking-tight">Axon</span>
        <span className="hidden font-mono text-[0.6rem] font-medium tracking-[0.14em] text-muted-foreground sm:block">
          PY · C++ · DSA
        </span>
      </span>
    </Link>
  )
}

export function Header() {
  const pathname = usePathname()
  const progress = useProgress()
  const days = streak(progress.days)
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
    setMoreOpen(false)
  }, [pathname])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false)
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const moreActive = MORE_NAV.some((m) => pathname.startsWith(m.href))

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />

        <nav
          aria-label="Main"
          className="hidden items-center gap-0.5 rounded-full border border-border/80 bg-card/60 p-1 shadow-xs backdrop-blur lg:flex"
        >
          {PRIMARY_NAV.map((item) => {
            const active =
              item.href === '/learn/dsa'
                ? pathname.startsWith('/learn/dsa') && !pathname.startsWith('/learn/dsa/visualizers')
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.84rem] text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground',
                  active && 'bg-background font-medium text-foreground shadow-xs ring-1 ring-border',
                )}
              >
                {item.dot && <span className={cn('size-1.5 rounded-full', item.dot)} aria-hidden="true" />}
                {item.label}
              </Link>
            )
          })}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[0.84rem] text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground',
                (moreOpen || moreActive) && 'bg-background font-medium text-foreground shadow-xs ring-1 ring-border',
              )}
            >
              More
              <ChevronDown className={cn('size-3.5 transition-transform', moreOpen && 'rotate-180')} aria-hidden="true" />
            </button>

            {moreOpen && (
              <div className="absolute right-0 top-full mt-2.5 w-64 rounded-2xl border border-border bg-card p-1.5 shadow-2xl">
                {MORE_NAV.map((item) => {
                  const active = pathname.startsWith(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className={cn(
                        'block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted',
                        active && 'bg-muted',
                      )}
                    >
                      <span className="block text-sm font-medium">{item.label}</span>
                      <span className="block text-xs text-muted-foreground">{item.desc}</span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-search'))}
            aria-label="Search (Ctrl+K)"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3 text-xs text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <Search className="size-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded-full bg-muted px-1.5 py-0.5 font-mono text-[0.62rem] xl:inline">⌘K</kbd>
          </button>
          <ThemeToggle />
          <Link
            href="/progress"
            className={cn(
              'hidden h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs transition hover:opacity-90 sm:inline-flex',
              pathname.startsWith('/progress') && 'ring-2 ring-python ring-offset-2 ring-offset-background',
            )}
          >
            <span>Progress</span>
            {days > 0 && (
              <span className="rounded-full bg-background/20 px-1.5 py-0.5 font-mono text-[0.7rem] font-semibold">
                🔥 {days}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-card/60 hover:bg-muted lg:hidden"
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
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
          <ul className="grid gap-1">
            {[...PRIMARY_NAV, ...MORE_NAV, { href: '/progress', label: 'My progress' }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block rounded-lg px-3 py-2 text-sm hover:bg-muted',
                    pathname.startsWith(item.href) && 'bg-muted font-medium',
                  )}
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
