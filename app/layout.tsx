import { ChatWidget } from '@/components/site/chat-widget'
import { SearchDialog, type SearchItem } from '@/components/site/search-dialog'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { getLessons, getProblems, getProjects } from '@/lib/content'
import { CPP_LESSONS } from '@/lib/cpp-lessons'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://v0-learnpy.vercel.app'),
  title: {
    default: 'Axon: Learn Python, C++ & DSA free, beginner to advanced',
    template: '%s | Axon',
  },
  description:
    'A free learning path for Python, C++ and Data Structures & Algorithms with interactive lessons, visualizers, an in-browser code runner, practice problems, projects and a roadmap. No signup.',
  generator: 'v0.app',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f5' },
    { media: '(prefers-color-scheme: dark)', color: '#14181f' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const searchItems: SearchItem[] = [
    ...getLessons('python').map((l) => ({
      title: l.title,
      href: `/learn/python/${l.slug}`,
      kind: 'Python',
      detail: `${l.module} · ${l.summary}`,
    })),
    ...getLessons('dsa').map((l) => ({
      title: l.title,
      href: `/learn/dsa/${l.slug}`,
      kind: 'DSA',
      detail: `${l.module} · ${l.summary}`,
    })),
    ...CPP_LESSONS.map((l) => ({
      title: l.title,
      href: `/cpp/${l.slug}`,
      kind: 'C++',
      detail: `${l.module} · ${l.text}`,
    })),
    {
      title: 'Mock Quiz Simulator',
      href: '/quiz',
      kind: 'Quiz',
      detail: '10-question randomized self-test across Python, C++20, and DSA',
    },
    {
      title: '3D DSA Studio & C++ Tracer',
      href: '/studio',
      kind: '3D Studio',
      detail: 'Interactive Three.js 3D viewport with step-by-step C++ code execution tracing and 31 C++ reference programs',
    },
    {
      title: 'DSA Visualizers Lab',
      href: '/learn/dsa/visualizers',
      kind: 'Visualizer',
      detail: 'Interactive Sorting, Binary Search, Two Pointers, Sliding Window, Stacks & Queues, BFS/DFS, and DP visualizers',
    },
    ...getProblems().map((p) => ({
      title: p.title,
      href: `/practice/${p.slug}`,
      kind: 'Practice',
      detail: `${p.track.toUpperCase()} · ${p.topic} · ${p.level}`,
    })),
    ...CPP_PROBLEMS.map((p) => ({
      title: `${p.title} (C++)`,
      href: `/cpp/practice/${p.slug}`,
      kind: 'C++ Practice',
      detail: `${p.topic} · ${p.level}`,
    })),
    ...getProjects().map((p) => ({
      title: p.title,
      href: `/projects/${p.slug}`,
      kind: 'Project',
      detail: p.summary,
    })),
  ]

  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh antialiased">
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')}catch(e){}" }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SearchDialog items={searchItems} />
        <ChatWidget />
      </body>
    </html>
  )
}
