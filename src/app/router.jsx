import { lazy, Suspense } from 'react'
import { Link, Route, Routes } from 'react-router'

import LabErrorBoundary from '../features/experience3d/components/LabErrorBoundary.jsx'
import MainLayout from '../layouts/MainLayout/MainLayout'
import HomePage from '../pages/HomePage/HomePage'
import ProjectsPage from '../pages/ProjectsPage/ProjectsPage'
import ProjectDetailPage from '../pages/ProjectDetailPage/ProjectDetailPage'
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage'

const Experience3D = lazy(() => import('../features/experience3d/Experience3D.jsx'))

function AppRouter() {
  return (
    <Routes>
      <Route path="/experience" element={
        <LabErrorBoundary><Suspense fallback={<main role="status" style={{ padding: 32 }}>A carregar Developer Lab… <Link to="/">Voltar ao clássico</Link></main>}>
          <Experience3D />
        </Suspense></LabErrorBoundary>
      } />
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/projects"
          element={<ProjectsPage />}
        />

        <Route
          path="/projects/:projectSlug"
          element={<ProjectDetailPage />}
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  )
}

export default AppRouter