export type WordNote = {
  word: string
  meaning: string
  example?: string
}

export type GrammarNote = {
  title: string
  explanation: string
}

export type TranscriptSegment = {
  id: string
  start: number
  end: number
  text: string
  grammar?: GrammarNote
}

export type Lesson = {
  id: string
  title: string
  description: string
  level: 'A2' | 'B1' | 'B2' | 'C1'
  videoUrl: string
  durationLabel: string
  segments: TranscriptSegment[]
  vocabulary: WordNote[]
}

export type LessonDraft = Omit<Lesson, 'id'> & { id?: string }
