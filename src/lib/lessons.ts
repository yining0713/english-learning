import { sampleLessons } from '../data/sampleLessons'
import type { Lesson } from '../types/lesson'

const STORAGE_KEY = 'echo-custom-lessons'

export function readLocalLessons(): Lesson[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Lesson[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeLocalLessons(lessons: Lesson[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons))
}

export async function fetchSharedLessons(): Promise<Lesson[]> {
  try {
    const response = await fetch(`/lessons.json?ts=${Date.now()}`, {
      cache: 'no-store',
    })
    if (!response.ok) return []
    const parsed = (await response.json()) as Lesson[]
    return Array.isArray(parsed) ? parsed.filter(isValidLesson) : []
  } catch {
    return []
  }
}

export function mergeLessons(
  shared: Lesson[],
  local: Lesson[] = readLocalLessons(),
): Lesson[] {
  const byId = new Map<string, Lesson>()
  for (const lesson of sampleLessons) byId.set(lesson.id, lesson)
  for (const lesson of shared) byId.set(lesson.id, lesson)
  for (const lesson of local) byId.set(lesson.id, lesson)
  return [...byId.values()]
}

export function isValidLesson(value: unknown): value is Lesson {
  if (!value || typeof value !== 'object') return false
  const lesson = value as Lesson
  return Boolean(
    lesson.id &&
      lesson.title &&
      lesson.videoUrl &&
      Array.isArray(lesson.segments) &&
      Array.isArray(lesson.vocabulary),
  )
}

export function createId(prefix = 'lesson'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}
