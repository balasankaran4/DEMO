import { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import MainLayout from './layouts/MainLayout';

const Home = lazy(() => import('./pages/Home'));
const History = lazy(() => import('./pages/History'));
const Stories = lazy(() => import('./pages/Stories'));
const Architecture = lazy(() => import('./pages/Architecture'));
const Highlights = lazy(() => import('./pages/Highlights'));
const TempleCity = lazy(() => import('./pages/TempleCity'));
const Sources = lazy(() => import('./pages/Sources'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/history" element={<History />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/highlights" element={<Highlights />} />
              <Route path="/temple-city" element={<TempleCity />} />
              <Route path="/sources" element={<Sources />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
