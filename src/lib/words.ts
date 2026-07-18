import type { WordNote } from '../types/lesson'

/** Strip punctuation so "latte," matches vocabulary entry "latte". */
export function normalizeWord(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^[“”"'‘’(]+/, '')
    .replace(/[“”"'‘’),.!?;:]+$/g, '')
    .trim()
}

export function findWordNote(
  raw: string,
  vocabulary: WordNote[],
): WordNote | undefined {
  const needle = normalizeWord(raw)
  if (!needle) return undefined

  return vocabulary.find((entry) => {
    const key = normalizeWord(entry.word)
    return key === needle || key === `${needle}s` || `${key}s` === needle
  })
}

export function splitWords(text: string): string[] {
  return text.split(/(\s+)/)
}
