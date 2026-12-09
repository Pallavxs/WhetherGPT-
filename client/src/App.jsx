import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import { CloudSun, Database, LogOut, RefreshCw, Server, UserCheck } from 'lucide-react';
import {
  getCurrentUser,
  logoutUser,
  selectToken,
  selectUser,
} from './features/auth/authSlice.js';
import {
  checkSystemHealth,
  selectSystemError,
  selectSystemHealth,
  selectSystemStatus,
} from './features/system/systemSlice.js';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import { ProtectedRoute, PublicOnlyRoute } from './routes/ProtectedRoute.jsx';

function StatusBadge({ label, value }) {
  const isHealthy = value === 'ok' || value === 'connected' || value === 'configured';
  const badgeStyle = isHealthy
    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
    : 'bg-amber-500/15 text-amber-300 border-amber-500/30';

  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}>
        {value || 'unknown'}
      </span>
    </div>
  );
}

function FoundationHome() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const health = useSelector(selectSystemHealth);
  const status = useSelector(selectSystemStatus);
  const error = useSelector(selectSystemError);

  useEffect(() => {
    dispatch(checkSystemHealth());
  }, [dispatch]);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
              <CloudSun className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">WeatherGPT</h1>
              <p className="text-sm text-slate-400">Authenticated Session &amp; System Health</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => dispatch(checkSystemHealth())}
              disabled={status === 'loading'}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-700 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${status === 'loading' ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => dispatch(logoutUser())}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>

        {user && (
          <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
            <div className="flex items-center gap-3">
              <UserCheck className="h-5 w-5 text-sky-400" />
              <div>
                <p className="text-sm font-medium text-white">{user.name}</p>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
            </div>
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-300">
              {user.role}
            </span>
          </div>
        )}

        <div className="mt-6 space-y-3">
          {status === 'loading' && !health && (
            <p className="text-sm text-slate-400">Checking backend connectivity...</p>
          )}

          {status === 'failed' && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
              Backend unreachable: {error}
            </div>
          )}

          {health && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Server className="h-3.5 w-3.5" />
                  Server
                </div>
                <StatusBadge label="API Status" value={health.server?.status} />
                <StatusBadge label="Environment" value={health.server?.environment} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Database className="h-3.5 w-3.5" />
                  Database &amp; Services
                </div>
                <StatusBadge label="MongoDB Atlas" value={health.database?.status} />
                <StatusBadge label="Redis Cache" value={health.integrations?.redis} />
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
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
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<FoundationHome />} />
      </Route>
    </Routes>
  );
}
