import {
  createId,
  isValidLesson,
  mergeLessons,
  readLocalLessons,
  writeLocalLessons,
} from './lessons'
import type { Lesson } from '../types/lesson'

export { createId, mergeLessons, readLocalLessons }

let sharedLessons: Lesson[] = []

export function setSharedLessons(lessons: Lesson[]) {
  sharedLessons = lessons
}

export function getSharedLessons(): Lesson[] {
  return sharedLessons
}

export function getAllLessons(): Lesson[] {
  return mergeLessons(sharedLessons, readLocalLessons())
}

export function getLessonById(id: string): Lesson | undefined {
  return getAllLessons().find((lesson) => lesson.id === id)
}

export function saveCustomLesson(lesson: Lesson): void {
  const existing = readLocalLessons()
  const index = existing.findIndex((item) => item.id === lesson.id)
  if (index >= 0) {
    existing[index] = lesson
  } else {
    existing.push(lesson)
  }
  writeLocalLessons(existing)
}

export function deleteCustomLesson(id: string): void {
  writeLocalLessons(readLocalLessons().filter((lesson) => lesson.id !== id))
}

export function isCustomLesson(id: string): boolean {
  return readLocalLessons().some((lesson) => lesson.id === id)
}

export function importLessons(lessons: Lesson[]): number {
  const existing = readLocalLessons()
  let added = 0
  for (const lesson of lessons) {
    if (!isValidLesson(lesson)) continue
    const index = existing.findIndex((item) => item.id === lesson.id)
    if (index >= 0) {
      existing[index] = lesson
    } else {
      existing.push(lesson)
      added += 1
    }
  }
  writeLocalLessons(existing)
  return added
}

export function exportCustomLessons(): Lesson[] {
  return readLocalLessons()
}
