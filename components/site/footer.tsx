import Link from 'next/link'
import { Logo } from './header'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A free, no-signup path from your first print() to confident problem solving. Everything runs in your browser.
          </p>
        </div>
        <FooterColumn
          title="Learn"
          links={[
            ['Python course', '/learn/python'],
            ['DSA course', '/learn/dsa'],
            ['Roadmap', '/roadmap'],
          ]}
        />
        <FooterColumn
          title="Practice"
          links={[
            ['Problems', '/practice'],
            ['Projects', '/projects'],
            ['Playground', '/playground'],
          ]}
        />
        <FooterColumn
          title="Reference"
          links={[
            ['Cheatsheets', '/cheatsheets'],
            ['My progress', '/progress'],
          ]}
        />
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="hover:text-foreground hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
