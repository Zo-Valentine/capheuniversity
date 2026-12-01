import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CurriculumPage } from './pages/CurriculumPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"            element={<HomePage />} />
        <Route path="/curriculum"  element={<CurriculumPage />} />
      </Routes>
    </BrowserRouter>
  );
}
