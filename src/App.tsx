import { Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { LessonPlayer } from './pages/LessonPlayer'
import { Teacher } from './pages/Teacher'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lesson/:lessonId" element={<LessonPlayer />} />
      <Route path="/teacher" element={<Teacher />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
