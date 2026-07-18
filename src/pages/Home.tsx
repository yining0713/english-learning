import { Link } from 'react-router-dom'
import { useLessons } from '../state/LessonsContext'

export function Home() {
  const { lessons, ready, refresh } = useLessons()

  return (
    <div className="page home">
      <header className="home-hero">
        <div className="home-hero__veil" aria-hidden="true" />
        <div className="home-hero__content">
          <p className="brand">Echo</p>
          <h1>Learn English from the clip.</h1>
          <p className="lede">
            Play a short video, follow the transcript, and tap words for meaning
            — with grammar tips along the way.
          </p>
          <div className="cta-row">
            <a className="btn btn--primary" href="#lessons">
              Browse lessons
            </a>
            <Link className="btn btn--ghost" to="/teacher">
              Teacher studio
            </Link>
          </div>
        </div>
      </header>

      <main id="lessons" className="section">
        <div className="section-head">
          <h2>Your lessons</h2>
          <p>Open any lesson on your phone. Add your own from Teacher studio.</p>
        </div>

        {!ready ? (
          <p className="muted">Loading lessons…</p>
        ) : (
          <ul className="lesson-list">
            {lessons.map((lesson, index) => (
              <li key={lesson.id} style={{ animationDelay: `${index * 60}ms` }}>
                <Link className="lesson-row" to={`/lesson/${lesson.id}`}>
                  <div>
                    <p className="lesson-meta">
                      <span>{lesson.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.durationLabel}</span>
                    </p>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                  </div>
                  <span className="lesson-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="footnote">
          Tip: on iPhone, open Share → Add to Home Screen for an app-like icon.
          <button type="button" className="text-btn" onClick={refresh}>
            Refresh list
          </button>
        </p>
      </main>
    </div>
  )
}
