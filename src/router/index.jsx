import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../layouts/RootLayout'
import AdminLayout from '../layouts/AdminLayout'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import DashboardPage from '../pages/admin/DashboardPage'
import UsersPage from '../pages/admin/UsersPage'
import ActivityPage from '../pages/admin/ActivityPage'
import AnnotationsPage from '../pages/admin/AnnotationsPage'
import UploadPage from '../pages/admin/UploadPage'
import AnalyticsPage from '../pages/admin/AnalyticsPage'
import SettingsPage from '../pages/admin/SettingsPage'
import AdminLoginPage from '../pages/admin/AdminLoginPage'
import AnnotationPage from '../pages/participant/AnnotationPage'
import JoinPage from '../pages/participant/JoinPage'
import PlayerPage from '../pages/participant/PlayerPage'
import ProfilePage from '../pages/participant/ProfilePage'
import LeaderboardPage from '../pages/LeaderboardPage'
import SongContextPage from '../pages/participant/SongContextPage'
import SubmissionCompletePage from '../pages/participant/SubmissionCompletePage'
import { PATHS } from './paths'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: PATHS.home, element: <HomePage /> },
      { path: PATHS.join, element: <JoinPage /> },
      { path: PATHS.profile, element: <ProfilePage /> },
      { path: PATHS.player, element: <PlayerPage /> },
      { path: PATHS.leaderboard, element: <LeaderboardPage /> },
      { path: PATHS.songContext, element: <SongContextPage /> },
      { path: PATHS.annotation, element: <AnnotationPage /> },
      { path: PATHS.submissionComplete, element: <SubmissionCompletePage /> },
      { path: PATHS.admin, element: <AdminLoginPage /> },
      {
        path: PATHS.adminDashboard,
        element: <AdminLayout />,
        children: [{ index: true, element: <DashboardPage /> }],
      },
      { path: PATHS.adminParticipants, element: <AdminLayout />, children: [{ index: true, element: <UsersPage /> }] },
      { path: PATHS.adminActivity, element: <AdminLayout />, children: [{ index: true, element: <ActivityPage /> }] },
      { path: PATHS.adminAnnotations, element: <AdminLayout />, children: [{ index: true, element: <AnnotationsPage /> }] },
      { path: PATHS.adminUpload, element: <AdminLayout />, children: [{ index: true, element: <UploadPage /> }] },
      { path: PATHS.adminAnalytics, element: <AdminLayout />, children: [{ index: true, element: <AnalyticsPage /> }] },
      { path: PATHS.adminSettings, element: <AdminLayout />, children: [{ index: true, element: <SettingsPage /> }] },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
