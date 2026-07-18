import { Link, useNavigate } from 'react-router-dom'
import { useState, type FormEvent } from 'react'
import { createId } from '../lib/storage'
import { useLessons } from '../state/LessonsContext'
import type { GrammarNote, Lesson, TranscriptSegment, WordNote } from '../types/lesson'

type DraftSegment = {
  start: string
  end: string
  text: string
  grammarTitle: string
  grammarExplanation: string
}

type DraftWord = {
  word: string
  meaning: string
  example: string
}

const emptySegment = (): DraftSegment => ({
  start: '0',
  end: '5',
  text: '',
  grammarTitle: '',
  grammarExplanation: '',
})

const emptyWord = (): DraftWord => ({
  word: '',
  meaning: '',
  example: '',
})

export function Teacher() {
  const navigate = useNavigate()
  const { lessons, saveLesson, removeLesson, isLocal, exportLocal, importFile } =
    useLessons()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [level, setLevel] = useState<Lesson['level']>('A2')
  const [videoUrl, setVideoUrl] = useState('')
  const [durationLabel, setDurationLabel] = useState('3 min')
  const [segments, setSegments] = useState<DraftSegment[]>([emptySegment()])
  const [vocabulary, setVocabulary] = useState<DraftWord[]>([emptyWord()])
  const [message, setMessage] = useState<string | null>(null)

  const customLessons = lessons.filter((lesson) => isLocal(lesson.id))

  function resetForm() {
    setTitle('')
    setDescription('')
    setLevel('A2')
    setVideoUrl('')
    setDurationLabel('3 min')
    setSegments([emptySegment()])
    setVocabulary([emptyWord()])
  }

  function handleSave(event: FormEvent) {
    event.preventDefault()
    setMessage(null)

    if (!title.trim() || !videoUrl.trim()) {
      setMessage('Please add a title and a video URL.')
      return
    }

    const parsedSegments: TranscriptSegment[] = []
    for (const [index, segment] of segments.entries()) {
      const start = Number(segment.start)
      const end = Number(segment.end)
      if (!segment.text.trim() || Number.isNaN(start) || Number.isNaN(end)) {
        setMessage(`Check timing and text on line ${index + 1}.`)
        return
      }

      const grammar: GrammarNote | undefined =
        segment.grammarTitle.trim() && segment.grammarExplanation.trim()
          ? {
              title: segment.grammarTitle.trim(),
              explanation: segment.grammarExplanation.trim(),
            }
          : undefined

      parsedSegments.push({
        id: createId('seg'),
        start,
        end,
        text: segment.text.trim(),
        grammar,
      })
    }

    const parsedVocabulary: WordNote[] = vocabulary
      .filter((item) => item.word.trim() && item.meaning.trim())
      .map((item) => ({
        word: item.word.trim(),
        meaning: item.meaning.trim(),
        example: item.example.trim() || undefined,
      }))

    const lesson: Lesson = {
      id: createId('lesson'),
      title: title.trim(),
      description: description.trim() || 'Custom lesson',
      level,
      videoUrl: videoUrl.trim(),
      durationLabel: durationLabel.trim() || 'Lesson',
      segments: parsedSegments,
      vocabulary: parsedVocabulary,
    }

    saveLesson(lesson)
    setMessage('Lesson saved on this device.')
    resetForm()
    navigate(`/lesson/${lesson.id}`)
  }

  function handleExport() {
    const local = exportLocal()
    if (local.length === 0) {
      setMessage('No custom lessons to export yet.')
      return
    }
    const blob = new Blob([JSON.stringify(local, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'echo-lessons.json'
    anchor.click()
    URL.revokeObjectURL(url)
    setMessage(
      'Exported echo-lessons.json. Share it with students (Import), or rename to lessons.json and put it in /public before you deploy so the whole class gets the lessons automatically.',
    )
  }

  function handleImport(file: File | null) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Lesson[]
        const list = Array.isArray(parsed) ? parsed : [parsed]
        const added = importFile(list)
        setMessage(`Imported ${list.length} lesson(s). ${added} new.`)
      } catch {
        setMessage('Could not read that JSON file.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="page teacher">
      <header className="teacher-hero">
        <Link className="back-link" to="/">
          ← Lessons
        </Link>
        <p className="brand">Echo</p>
        <h1>Teacher studio</h1>
        <p className="lede">
          Paste a video link, add timed transcript lines, then attach vocabulary
          and grammar notes. Export a JSON file to share with your class.
        </p>
      </header>

      <section className="section teacher-help">
        <h2>How to host a video</h2>
        <p>
          Upload your clip somewhere public (Google Drive direct link, Dropbox,
          Cloudflare R2, or an unlisted file host), then paste the direct{' '}
          <code>.mp4</code> URL below. For ~20 students, a shared drive link is
          enough — no heavy backend needed.
        </p>
      </section>

      <form className="section teacher-form" onSubmit={handleSave}>
        <div className="section-head">
          <h2>New lesson</h2>
          <p>Keep clips short — one scene or dialogue works best.</p>
        </div>

        <label>
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ordering at a café"
            required
          />
        </label>

        <label>
          Description
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What should students notice in this clip?"
            rows={3}
          />
        </label>

        <div className="form-grid">
          <label>
            Level
            <select
              value={level}
              onChange={(event) =>
                setLevel(event.target.value as Lesson['level'])
              }
            >
              <option value="A2">A2</option>
              <option value="B1">B1</option>
              <option value="B2">B2</option>
              <option value="C1">C1</option>
            </select>
          </label>
          <label>
            Duration label
            <input
              value={durationLabel}
              onChange={(event) => setDurationLabel(event.target.value)}
              placeholder="4 min"
            />
          </label>
        </div>

        <label>
          Video URL
          <input
            value={videoUrl}
            onChange={(event) => setVideoUrl(event.target.value)}
            placeholder="https://…/lesson.mp4"
            required
          />
        </label>

        <div className="editor-block">
          <div className="editor-block__head">
            <h3>Transcript lines</h3>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setSegments((items) => [...items, emptySegment()])}
            >
              Add line
            </button>
          </div>

          {segments.map((segment, index) => (
            <fieldset key={`seg-${index}`} className="editor-item">
              <legend>Line {index + 1}</legend>
              <div className="form-grid">
                <label>
                  Start (sec)
                  <input
                    value={segment.start}
                    onChange={(event) => {
                      const value = event.target.value
                      setSegments((items) =>
                        items.map((item, i) =>
                          i === index ? { ...item, start: value } : item,
                        ),
                      )
                    }}
                  />
                </label>
                <label>
                  End (sec)
                  <input
                    value={segment.end}
                    onChange={(event) => {
                      const value = event.target.value
                      setSegments((items) =>
                        items.map((item, i) =>
                          i === index ? { ...item, end: value } : item,
                        ),
                      )
                    }}
                  />
                </label>
              </div>
              <label>
                Text
                <textarea
                  value={segment.text}
                  onChange={(event) => {
                    const value = event.target.value
                    setSegments((items) =>
                      items.map((item, i) =>
                        i === index ? { ...item, text: value } : item,
                      ),
                    )
                  }}
                  rows={2}
                  required
                />
              </label>
              <label>
                Grammar title (optional)
                <input
                  value={segment.grammarTitle}
                  onChange={(event) => {
                    const value = event.target.value
                    setSegments((items) =>
                      items.map((item, i) =>
                        i === index ? { ...item, grammarTitle: value } : item,
                      ),
                    )
                  }}
                  placeholder="Polite requests with could"
                />
              </label>
              <label>
                Grammar explanation (optional)
                <textarea
                  value={segment.grammarExplanation}
                  onChange={(event) => {
                    const value = event.target.value
                    setSegments((items) =>
                      items.map((item, i) =>
                        i === index
                          ? { ...item, grammarExplanation: value }
                          : item,
                      ),
                    )
                  }}
                  rows={2}
                />
              </label>
              {segments.length > 1 && (
                <button
                  type="button"
                  className="text-btn"
                  onClick={() =>
                    setSegments((items) => items.filter((_, i) => i !== index))
                  }
                >
                  Remove line
                </button>
              )}
            </fieldset>
          ))}
        </div>

        <div className="editor-block">
          <div className="editor-block__head">
            <h3>Vocabulary</h3>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setVocabulary((items) => [...items, emptyWord()])}
            >
              Add word
            </button>
          </div>

          {vocabulary.map((item, index) => (
            <fieldset key={`word-${index}`} className="editor-item">
              <legend>Word {index + 1}</legend>
              <label>
                Word
                <input
                  value={item.word}
                  onChange={(event) => {
                    const value = event.target.value
                    setVocabulary((items) =>
                      items.map((entry, i) =>
                        i === index ? { ...entry, word: value } : entry,
                      ),
                    )
                  }}
                  placeholder="takeaway"
                />
              </label>
              <label>
                Meaning
                <textarea
                  value={item.meaning}
                  onChange={(event) => {
                    const value = event.target.value
                    setVocabulary((items) =>
                      items.map((entry, i) =>
                        i === index ? { ...entry, meaning: value } : entry,
                      ),
                    )
                  }}
                  rows={2}
                />
              </label>
              <label>
                Example (optional)
                <input
                  value={item.example}
                  onChange={(event) => {
                    const value = event.target.value
                    setVocabulary((items) =>
                      items.map((entry, i) =>
                        i === index ? { ...entry, example: value } : entry,
                      ),
                    )
                  }}
                />
              </label>
              {vocabulary.length > 1 && (
                <button
                  type="button"
                  className="text-btn"
                  onClick={() =>
                    setVocabulary((items) =>
                      items.filter((_, i) => i !== index),
                    )
                  }
                >
                  Remove word
                </button>
              )}
            </fieldset>
          ))}
        </div>

        <div className="cta-row">
          <button type="submit" className="btn btn--primary">
            Save lesson
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={handleExport}
          >
            Export JSON
          </button>
          <label className="btn btn--ghost file-btn">
            Import JSON
            <input
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(event) => {
                handleImport(event.target.files?.[0] ?? null)
                event.currentTarget.value = ''
              }}
            />
          </label>
        </div>

        {message && <p className="form-message">{message}</p>}
      </form>

      <section className="section">
        <div className="section-head">
          <h2>Saved on this device</h2>
          <p>Custom lessons stay in this browser until you clear site data.</p>
        </div>
        {customLessons.length === 0 ? (
          <p className="muted">No custom lessons yet.</p>
        ) : (
          <ul className="lesson-list">
            {customLessons.map((lesson) => (
              <li key={lesson.id}>
                <div className="lesson-row lesson-row--static">
                  <div>
                    <p className="lesson-meta">
                      <span>{lesson.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.durationLabel}</span>
                    </p>
                    <h3>{lesson.title}</h3>
                  </div>
                  <div className="row-actions">
                    <Link className="text-btn" to={`/lesson/${lesson.id}`}>
                      Open
                    </Link>
                    <button
                      type="button"
                      className="text-btn"
                      onClick={() => removeLesson(lesson.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
