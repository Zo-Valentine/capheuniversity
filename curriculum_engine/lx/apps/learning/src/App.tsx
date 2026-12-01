import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Nav } from './components/Nav';
import { AuthGuard } from './components/AuthGuard';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { CoursePage } from './pages/CoursePage';
import { ClassroomPage } from './pages/ClassroomPage';
import { CapstonePage } from './pages/CapstonePage';
import { ProgressPage } from './pages/ProgressPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected — require auth token (bypassed in mock/dev mode) */}
        <Route path="/*" element={
          <AuthGuard>
            <Nav />
            <Routes>
              <Route path="/"                              element={<Navigate to="/learn" replace />} />
              <Route path="/learn"                         element={<DashboardPage />} />
              <Route path="/learn/courses/:slug"           element={<CoursePage />} />
              <Route path="/learn/classroom/:courseId"           element={<ClassroomPage />} />
              <Route path="/learn/classroom/:courseId/capstone" element={<CapstonePage />} />
              <Route path="/learn/progress"                     element={<ProgressPage />} />
            </Routes>
          </AuthGuard>
        } />
      </Routes>
    </BrowserRouter>
  );
}
