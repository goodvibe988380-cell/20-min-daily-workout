import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ProgressProvider } from './context/ProgressContext';
import { BackgroundMusicProvider } from './context/BackgroundMusicContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { SessionEnginePage } from './pages/SessionEnginePage';
import { SuryaNamaskarPage } from './pages/SuryaNamaskarPage';

export function AppRoutes() {
  const location = useLocation();
  const isSessionRoute = location.pathname.startsWith('/session');

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9] text-[#174A35]">
      {!isSessionRoute ? <Navbar /> : null}
      <main className="flex-1">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/session" element={<SessionEnginePage />} />
          <Route path="/session/:dayId" element={<SessionEnginePage />} />
          <Route path="/surya-namaskar" element={<SuryaNamaskarPage />} />
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="/weekly" element={<Navigate to="/" replace />} />
          <Route path="/progress" element={<Navigate to="/" replace />} />
          <Route path="/trainers" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isSessionRoute ? <Footer /> : null}
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <BackgroundMusicProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </BackgroundMusicProvider>
      </ProgressProvider>
    </MotionConfig>
  );
}

export default App;
