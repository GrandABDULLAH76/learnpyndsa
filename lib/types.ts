export type Track = 'python' | 'dsa'
export type Level = 'beginner' | 'intermediate' | 'advanced'

export interface QuizQuestion {
  q: string
  options: string[]
  answer: number
  explain: string
}

export interface Lesson {
  slug: string
  track: Track
  level: Level
  module: string
  title: string
  summary: string
  minutes: number
  content: string
  quiz: QuizQuestion[]
  practice?: string[]
}

export interface TestCase {
  args: string
  expected: string
}

export interface Problem {
  slug: string
  title: string
  track: Track
  level: Level
  topic: string
  description: string
  fn: string
  starter: string
  tests: TestCase[]
  hints: string[]
  solution: string
  unordered?: boolean
  lesson?: string
}

export interface Project {
  slug: string
  title: string
  level: Level
  language?: 'python' | 'cpp'
  summary: string
  skills: string[]
  steps: string[]
  stretch: string[]
  starter: string
}

export const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced']

export const LEVEL_LABEL: Record<Level, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

export const TRACK_LABEL: Record<Track, string> = {
  python: 'Python',
  dsa: 'Data Structures & Algorithms',
}
