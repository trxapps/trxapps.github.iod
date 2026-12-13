import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/App';
import Standalone from './components/layout/Standalone';
import HomePage from './pages/HomePage';
import StandaloneDemoPage from './pages/StandaloneDemoPage';
import StandaloneNoActionPage from './pages/StandaloneNoActionPage';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      <Route element={<Standalone showBottomAction />}>
        <Route path="/demo/standalone" element={<StandaloneDemoPage />} />
      </Route>

      <Route element={<Standalone />}>
        <Route
          path="/demo/standalone-no-action"
          element={<StandaloneNoActionPage />}
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
