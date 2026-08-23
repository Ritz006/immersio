import { Navigate } from 'react-router-dom'
import { PATHS } from '../../router/paths'

// Kept for existing bookmarks; annotation now shares the music player screen.
export default function AnnotationPage() {
  return <Navigate to={PATHS.player} replace />
}
