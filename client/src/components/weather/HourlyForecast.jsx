import { Droplets, RefreshCw } from 'lucide-react';
import { formatHour, formatTemperature } from '../../utils/weatherFormatters.js';
import WeatherIcon from './WeatherIcon.jsx';

export default function HourlyForecast({ forecast, loading, error, onRetry }) {
  if (loading && !forecast) {
    return (
      <section className="rounded-2xl bg-white p-6 ambient-shadow lg:col-span-12 animate-pulse">
        <div className="h-5 w-40 rounded bg-slate-200" />
        <div className="mt-4 flex gap-3 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-28 w-24 shrink-0 rounded-xl bg-slate-100" />
          ))}
        </div>
      </section>
    );
  }

  if (error && !forecast) {
    return (
      <section className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/60 p-6 lg:col-span-12">
        <div>
          <h2 className="font-display text-base font-semibold text-rose-900">Hourly Forecast</h2>
          <p className="text-sm text-rose-700">{error}</p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-rose-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      </section>
    );
  }

  const now = Date.now();
  const hourlyList = (forecast?.hourly || [])
    .filter((item) => {
      const ts = new Date(item.time).getTime();
      return !Number.isNaN(ts) && ts >= now - 60 * 60 * 1000;
    })
    .slice(0, 24);

  return (
    <section className="rounded-2xl bg-white p-6 ambient-shadow lg:col-span-12">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-[#0b1c30]">Hourly Forecast</h2>
        <span className="text-xs text-[#64748b]">Next 24 hours</span>
      </div>

      {hourlyList.length === 0 ? (
        <p className="text-sm text-[#64748b]">Hourly forecast data is unavailable.</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {hourlyList.map((hour) => (
            <div
              key={hour.time}
              className="flex w-24 shrink-0 flex-col items-center justify-between rounded-xl border border-slate-100 bg-[#eff4ff]/50 px-3 py-3.5 text-center"
            >
              <span className="text-xs font-medium text-[#64748b] tabular-nums">
                {formatHour(hour.time)}
              </span>
              <WeatherIcon
                code={hour.weatherCode}
                condition={hour.condition}
                className="my-2.5 h-6 w-6 text-[#006591]"
              />
              <span className="font-display text-base font-semibold text-[#0b1c30] tabular-nums">
                {formatTemperature(hour.temperature)}
              </span>
              {hour.precipitationProbability !== null &&
                hour.precipitationProbability !== undefined && (
                  <span className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-medium text-[#0ea5e9] tabular-nums">
                    <Droplets className="h-3 w-3" />
                    {hour.precipitationProbability}%
                  </span>
                )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
