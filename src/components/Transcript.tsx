import type { TranscriptSegment, WordNote } from '../types/lesson'
import { findWordNote, splitWords } from '../lib/words'

type TranscriptProps = {
  segments: TranscriptSegment[]
  vocabulary: WordNote[]
  activeId: string | null
  selectedWord: string | null
  onSelectWord: (word: string) => void
  onSeek: (time: number) => void
}

export function Transcript({
  segments,
  vocabulary,
  activeId,
  selectedWord,
  onSelectWord,
  onSeek,
}: TranscriptProps) {
  return (
    <ol className="transcript">
      {segments.map((segment) => {
        const active = segment.id === activeId
        const tokens = splitWords(segment.text)

        return (
          <li key={segment.id}>
            <button
              type="button"
              className={`transcript-line${active ? ' is-active' : ''}`}
              onClick={() => onSeek(segment.start)}
            >
              <span className="transcript-time">
                {formatTime(segment.start)}
              </span>
              <span className="transcript-text">
                {tokens.map((token, index) => {
                  if (/^\s+$/.test(token)) {
                    return <span key={`${segment.id}-s-${index}`}>{token}</span>
                  }

                  const note = findWordNote(token, vocabulary)
                  const normalized = note?.word.toLowerCase() ?? ''
                  const isSelected =
                    !!note && selectedWord?.toLowerCase() === normalized

                  if (!note) {
                    return <span key={`${segment.id}-w-${index}`}>{token}</span>
                  }

                  return (
                    <button
                      key={`${segment.id}-w-${index}`}
                      type="button"
                      className={`word-chip${isSelected ? ' is-selected' : ''}`}
                      onClick={(event) => {
                        event.stopPropagation()
                        onSelectWord(note.word)
                      }}
                    >
                      {token}
                    </button>
                  )
                })}
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
