import { Route, Routes } from 'react-router'

import MainLayout from '../layouts/MainLayout/MainLayout'
import HomePage from '../pages/HomePage/HomePage'
import ProjectsPage from '../pages/ProjectsPage/ProjectsPage'
import ProjectDetailPage from '../pages/ProjectDetailPage/ProjectDetailPage'
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage'

function AppRouter() {
  return (
    <Routes>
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