import type { GrammarNote, WordNote } from '../types/lesson'

type StudyPanelProps = {
  word: WordNote | null
  grammar: GrammarNote | null
  onClearWord: () => void
}

export function StudyPanel({ word, grammar, onClearWord }: StudyPanelProps) {
  if (!word && !grammar) {
    return (
      <aside className="study-panel study-panel--empty" aria-live="polite">
        <p className="study-panel__hint">
          Tap a highlighted word for its meaning, or follow the grammar tip as
          each line plays.
        </p>
      </aside>
    )
  }

  return (
    <aside className="study-panel" aria-live="polite">
      {word && (
        <div className="study-block">
          <div className="study-block__header">
            <p className="study-label">Word</p>
            <button type="button" className="text-btn" onClick={onClearWord}>
              Clear
            </button>
          </div>
          <h3 className="study-word">{word.word}</h3>
          <p className="study-meaning">{word.meaning}</p>
          {word.example && (
            <p className="study-example">
              <span>Example:</span> {word.example}
            </p>
          )}
        </div>
      )}

      {grammar && (
        <div className="study-block">
          <p className="study-label">Grammar</p>
          <h3 className="study-grammar-title">{grammar.title}</h3>
          <p className="study-meaning">{grammar.explanation}</p>
        </div>
      )}
    </aside>
  )
}
