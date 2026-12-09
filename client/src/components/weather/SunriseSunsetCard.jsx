import { Sunrise, Sunset } from 'lucide-react';
import { formatTime } from '../../utils/weatherFormatters.js';

export default function SunriseSunsetCard({ todayForecast, loading }) {
  if (loading && !todayForecast) {
    return (
      <section className="rounded-2xl bg-white p-6 ambient-shadow lg:col-span-4 animate-pulse">
        <div className="h-5 w-36 rounded bg-slate-200" />
        <div className="mt-6 h-24 rounded-xl bg-slate-100" />
      </section>
    );
  }

  const sunrise = todayForecast?.sunrise;
  const sunset = todayForecast?.sunset;

  let progressPercent = null;
  if (sunrise && sunset) {
    const start = new Date(sunrise).getTime();
    const end = new Date(sunset).getTime();
    const now = Date.now();
    if (!Number.isNaN(start) && !Number.isNaN(end) && end > start) {
      progressPercent = Math.min(100, Math.max(0, Math.round(((now - start) / (end - start)) * 100)));
    }
  }

  return (
    <section className="flex flex-col justify-between rounded-2xl bg-white p-6 ambient-shadow lg:col-span-4">
      <div>
        <h2 className="font-display text-base font-semibold text-[#0b1c30]">Sunrise &amp; Sunset</h2>
        <p className="mt-1 text-xs text-[#64748b]">Daylight cycle for selected location</p>
      </div>

      {!sunrise && !sunset ? (
        <p className="mt-6 text-sm text-[#64748b]">Sunrise and sunset times are unavailable.</p>
      ) : (
        <div className="mt-6 space-y-5">
          {progressPercent !== null && (
            <div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eff4ff]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-[#0ea5e9] transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="mt-1.5 text-right text-[11px] font-medium text-[#64748b] tabular-nums">
                Daylight progress: {progressPercent}%
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#eff4ff]/70 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-600">
                <Sunrise className="h-4 w-4" />
                <span>Sunrise</span>
              </div>
              <p className="font-display text-lg font-semibold text-[#0b1c30] tabular-nums">
                {formatTime(sunrise)}
              </p>
            </div>

            <div className="rounded-xl bg-[#eff4ff]/70 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-orange-600">
                <Sunset className="h-4 w-4" />
                <span>Sunset</span>
              </div>
              <p className="font-display text-lg font-semibold text-[#0b1c30] tabular-nums">
                {formatTime(sunset)}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
