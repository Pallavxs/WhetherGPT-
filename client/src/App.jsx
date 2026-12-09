import { lazy, Suspense, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { getCurrentUser, selectToken } from './features/auth/authSlice.js';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import { ProtectedRoute, PublicOnlyRoute } from './routes/ProtectedRoute.jsx';

const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage.jsx'));
const AssistantPage = lazy(() => import('./pages/assistant/AssistantPage.jsx'));
const ComparisonPage = lazy(() => import('./pages/comparison/ComparisonPage.jsx'));
const WeatherMapPage = lazy(() => import('./pages/map/WeatherMapPage.jsx'));

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8f9ff] text-[#3e4850]">
      <div className="flex items-center gap-2.5 text-sm font-medium">
        <Loader2 className="h-5 w-5 animate-spin text-[#0ea5e9]" />
        Loading WeatherGPT...
      </div>
    </div>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const token = useSelector(selectToken);

  useEffect(() => {
    if (token) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, token]);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/comparison" element={<ComparisonPage />} />
          <Route path="/map" element={<WeatherMapPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
