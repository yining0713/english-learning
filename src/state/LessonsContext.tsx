import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { fetchSharedLessons } from '../lib/lessons'
import {
  deleteCustomLesson,
  exportCustomLessons,
  getAllLessons,
  getLessonById,
  importLessons,
  isCustomLesson,
  saveCustomLesson,
  setSharedLessons,
} from '../lib/storage'
import type { Lesson } from '../types/lesson'

type LessonsContextValue = {
  lessons: Lesson[]
  ready: boolean
  refresh: () => void
  getById: (id: string) => Lesson | undefined
  saveLesson: (lesson: Lesson) => void
  removeLesson: (id: string) => void
  isLocal: (id: string) => boolean
  exportLocal: () => Lesson[]
  importFile: (lessons: Lesson[]) => number
}

const LessonsContext = createContext<LessonsContextValue | null>(null)

export function LessonsProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const shared = await fetchSharedLessons()
      if (cancelled) return
      setSharedLessons(shared)
      setReady(true)
      setVersion((value) => value + 1)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo<LessonsContextValue>(() => {
    void version
    return {
      lessons: getAllLessons(),
      ready,
      refresh: () => setVersion((value) => value + 1),
      getById: (id) => getLessonById(id),
      saveLesson: (lesson) => {
        saveCustomLesson(lesson)
        setVersion((value) => value + 1)
      },
      removeLesson: (id) => {
        deleteCustomLesson(id)
        setVersion((value) => value + 1)
      },
      isLocal: (id) => isCustomLesson(id),
      exportLocal: () => exportCustomLessons(),
      importFile: (lessons) => {
        const added = importLessons(lessons)
        setVersion((value) => value + 1)
        return added
      },
    }
  }, [ready, version])

  return (
    <LessonsContext.Provider value={value}>{children}</LessonsContext.Provider>
  )
}

export function useLessons() {
  const context = useContext(LessonsContext)
  if (!context) {
    throw new Error('useLessons must be used within LessonsProvider')
  }
  return context
}
