import { Calendar, Menu } from 'lucide-react';
import CitySearch from '../weather/CitySearch.jsx';
import { formatLocationName } from '../../utils/weatherFormatters.js';

export default function DashboardHeader({ selectedLocation, onOpenMobileNav }) {
  const todayLabel = new Date().toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 md:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation"
            className="rounded-xl p-2 text-[#3e4850] transition hover:bg-[#eff4ff] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <CitySearch />
        </div>

        <div className="flex items-center gap-4 text-right">
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#0b1c30]">
              {formatLocationName(selectedLocation)}
            </p>
            <p className="flex items-center justify-end gap-1.5 text-xs text-[#64748b]">
              <Calendar className="h-3.5 w-3.5" />
              <span>{todayLabel}</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
