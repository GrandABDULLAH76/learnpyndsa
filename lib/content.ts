import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import type { Lesson, Level, Problem, Project, QuizQuestion, Track } from './types'

const ROOT = path.join(process.cwd(), 'content')

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: raw }
  const meta: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim()
  }
  return { meta, body: match[2] }
}

function listMarkdown(dir: string): string[] {
  const full = path.join(ROOT, dir)
  if (!fs.existsSync(full)) return []
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.md'))
    .sort()
}

function slugFromFile(file: string) {
  return file.replace(/^\d+-/, '').replace(/\.md$/, '')
}

function parseQuiz(block: string): QuizQuestion[] {
  return block
    .split(/\n---\n/)
    .map((chunk) => {
      const lines = chunk
        .trim()
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
      const options: string[] = []
      let answer = 0
      let q = ''
      let explain = ''
      for (const line of lines) {
        if (line.startsWith('Q:')) q = line.slice(2).trim()
        else if (line.startsWith('A*:')) {
          answer = options.length
          options.push(line.slice(3).trim())
        } else if (line.startsWith('A:')) options.push(line.slice(2).trim())
        else if (line.startsWith('E:')) explain = line.slice(2).trim()
      }
      return { q, options, answer, explain }
    })
    .filter((x) => x.q && x.options.length > 1)
}

let lessonCache: Lesson[] | null = null

export function getLessons(track?: Track): Lesson[] {
  if (!lessonCache || process.env.NODE_ENV !== 'production') {
    const all: Lesson[] = []
    for (const t of ['python', 'dsa'] as Track[]) {
      for (const file of listMarkdown(`lessons/${t}`)) {
        const raw = fs.readFileSync(path.join(ROOT, 'lessons', t, file), 'utf8')
        const { meta, body } = parseFrontmatter(raw)
        let quiz: QuizQuestion[] = []
        const content = body.replace(/```quiz\n([\s\S]*?)```/, (_, block: string) => {
          quiz = parseQuiz(block)
          return ''
        })
        all.push({
          slug: slugFromFile(file),
          track: t,
          level: (meta.level as Level) ?? 'beginner',
          module: meta.module ?? 'General',
          title: meta.title ?? slugFromFile(file),
          summary: meta.summary ?? '',
          minutes: Number(meta.minutes ?? 10),
          content: content.trim(),
          quiz,
          practice: meta.practice ? meta.practice.split(',').map((s) => s.trim()) : [],
        })
      }
    }
    lessonCache = all
  }
  return track ? lessonCache.filter((l) => l.track === track) : lessonCache
}

export function getLesson(track: Track, slug: string): Lesson | undefined {
  return getLessons(track).find((l) => l.slug === slug)
}

function extractBlock(body: string, name: string): string {
  const match = body.match(new RegExp('```' + name + '\\n([\\s\\S]*?)```'))
  return match ? match[1].replace(/\n$/, '') : ''
}

let problemCache: Problem[] | null = null

export function getProblems(): Problem[] {
  if (!problemCache || process.env.NODE_ENV !== 'production') {
    problemCache = listMarkdown('problems').map((file) => {
      const raw = fs.readFileSync(path.join(ROOT, 'problems', file), 'utf8')
      const { meta, body } = parseFrontmatter(raw)
      const tests = extractBlock(body, 'tests')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .map((line) => {
          const idx = line.indexOf(' => ')
          return { args: line.slice(0, idx).trim(), expected: line.slice(idx + 4).trim() }
        })
      const hints = extractBlock(body, 'hints')
        .split('\n')
        .map((l) => l.replace(/^[-*]\s*/, '').trim())
        .filter(Boolean)
      const description = body
        .replace(/```(starter|solution|tests|hints)\n[\s\S]*?```/g, '')
        .trim()
      return {
        slug: slugFromFile(file),
        title: meta.title ?? slugFromFile(file),
        track: (meta.track as Track) ?? 'python',
        level: (meta.level as Level) ?? 'beginner',
        topic: meta.topic ?? 'General',
        fn: meta.fn ?? 'solve',
        unordered: meta.unordered === 'true',
        lesson: meta.lesson,
        description,
        starter: extractBlock(body, 'starter'),
        solution: extractBlock(body, 'solution'),
        tests,
        hints,
      }
    })
  }
  return problemCache
}

export function getProblem(slug: string): Problem | undefined {
  return getProblems().find((p) => p.slug === slug)
}

let projectCache: Project[] | null = null

export function getProjects(): (Project & { body: string })[] {
  if (!projectCache || process.env.NODE_ENV !== 'production') {
    projectCache = listMarkdown('projects').map((file) => {
      const raw = fs.readFileSync(path.join(ROOT, 'projects', file), 'utf8')
      const { meta, body } = parseFrontmatter(raw)
      return {
        slug: slugFromFile(file),
        title: meta.title ?? slugFromFile(file),
        level: (meta.level as Level) ?? 'beginner',
        language: meta.language === 'cpp' ? 'cpp' : 'python',
        summary: meta.summary ?? '',
        skills: meta.skills ? meta.skills.split(',').map((s) => s.trim()) : [],
        steps: [],
        stretch: [],
        starter: extractBlock(body, 'starter'),
        body: body.replace(/```starter\n[\s\S]*?```/, '').trim(),
      }
    })
  }
  return projectCache as (Project & { body: string })[]
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug)
}

export function groupByModule(lessons: Lesson[]) {
  const groups: { level: Level; module: string; lessons: Lesson[] }[] = []
  for (const lesson of lessons) {
    const last = groups[groups.length - 1]
    if (last && last.module === lesson.module && last.level === lesson.level) last.lessons.push(lesson)
    else groups.push({ level: lesson.level, module: lesson.module, lessons: [lesson] })
  }
  return groups
}
