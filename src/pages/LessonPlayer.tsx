import { Link, useParams } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { StudyPanel } from '../components/StudyPanel'
import { Transcript } from '../components/Transcript'
import { findWordNote } from '../lib/words'
import { useLessons } from '../state/LessonsContext'
import type { WordNote } from '../types/lesson'

export function LessonPlayer() {
  const { lessonId = '' } = useParams()
  const { getById, ready } = useLessons()
  const lesson = getById(lessonId)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [selectedWord, setSelectedWord] = useState<string | null>(null)

  useEffect(() => {
    setSelectedWord(null)
    setCurrentTime(0)
  }, [lessonId])

  if (!ready) {
    return (
      <div className="page empty-state">
        <p className="brand brand--small">Echo</p>
        <p className="muted">Loading lesson…</p>
      </div>
    )
  }

  if (!lesson) {
    return (
      <div className="page empty-state">
        <p className="brand brand--small">Echo</p>
        <h1>Lesson not found</h1>
        <p>This lesson may have been removed from this device.</p>
        <Link className="btn btn--primary" to="/">
          Back to lessons
        </Link>
      </div>
    )
  }

  const activeSegment =
    lesson.segments.find(
      (segment) => currentTime >= segment.start && currentTime < segment.end,
    ) ??
    lesson.segments.find((segment) => currentTime < segment.start) ??
    null

  const wordNote: WordNote | null = selectedWord
    ? (findWordNote(selectedWord, lesson.vocabulary) ?? null)
    : null

  return (
    <div className="page player">
      <header className="player-top">
        <Link className="back-link" to="/">
          ← Lessons
        </Link>
        <div>
          <p className="brand brand--small">Echo</p>
          <h1>{lesson.title}</h1>
          <p className="player-meta">
            {lesson.level} · {lesson.durationLabel}
          </p>
        </div>
      </header>

      <div className="player-stage">
        <video
          ref={videoRef}
          className="player-video"
          src={lesson.videoUrl}
          controls
          playsInline
          preload="metadata"
          onTimeUpdate={(event) => {
            setCurrentTime(event.currentTarget.currentTime)
          }}
        />
      </div>

      <div className="player-body">
        <StudyPanel
          word={wordNote}
          grammar={activeSegment?.grammar ?? null}
          onClearWord={() => setSelectedWord(null)}
        />

        <section className="transcript-panel">
          <div className="section-head section-head--compact">
            <h2>Transcript</h2>
            <p>Tap a line to jump. Highlighted words have definitions.</p>
          </div>
          <Transcript
            segments={lesson.segments}
            vocabulary={lesson.vocabulary}
            activeId={activeSegment?.id ?? null}
            selectedWord={selectedWord}
            onSelectWord={setSelectedWord}
            onSeek={(time) => {
              const video = videoRef.current
              if (!video) return
              video.currentTime = time
              void video.play()
              setCurrentTime(time)
            }}
          />
        </section>
      </div>
    </div>
  )
}
