import { useEffect, useState } from 'react';
import { ArrowLeftRight, Bot, LayoutDashboard, LogOut, Map, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import WeatherGPTLogo from '../common/WeatherGPTLogo.jsx';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'AI Assistant', to: '/assistant', icon: Bot },
  { label: 'City Comparison', to: '/comparison', icon: ArrowLeftRight },
  { label: 'Map', to: '/map', icon: Map },
];

function getInitials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function UserAvatar({ user }) {
  const imageUrl = (user?.avatar || user?.profilePicture || '').trim();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={user?.name ? `${user.name} avatar` : 'User avatar'}
        onError={() => setImgError(true)}
        className="h-9 w-9 shrink-0 rounded-full border border-slate-200 object-cover"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0ea5e9]/15 text-xs font-bold text-[#006591]"
    >
      {getInitials(user?.name)}
    </div>
  );
}

export default function Sidebar({ user, onLogout, open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[1100] bg-slate-900/35 backdrop-blur-xs transition-opacity lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Sidebar"
        className={`fixed inset-y-0 left-0 z-[1200] flex w-64 shrink-0 flex-col bg-white px-4 py-6 shadow-lg transition-transform duration-300 ease-out lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:translate-x-0 lg:shadow-sm ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-2">
          <WeatherGPTLogo />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Main Navigation" className="flex flex-1 flex-col gap-1.5">
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#eff4ff] text-[#006591]'
                    : 'text-[#3e4850] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-4">
          {user && (
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5">
              <UserAvatar user={user} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#0b1c30]">{user.name}</p>
                <p className="truncate text-[11px] text-[#64748b]" title={user.email}>
                  {user.email}
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="shrink-0 rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
