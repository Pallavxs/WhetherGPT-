import { Droplets, RefreshCw } from 'lucide-react';
import { getWeatherMeta } from '../../utils/weatherCodes.js';
import { formatDayLabel, formatTemperature } from '../../utils/weatherFormatters.js';
import WeatherIcon from './WeatherIcon.jsx';

export default function WeeklyForecast({ forecast, loading, error, onRetry }) {
  if (loading && !forecast) {
    return (
      <section className="rounded-2xl bg-white p-6 ambient-shadow lg:col-span-8 animate-pulse">
        <div className="h-5 w-40 rounded bg-slate-200" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-10 rounded-xl bg-slate-100" />
          ))}
        </div>
      </section>
    );
  }

  if (error && !forecast) {
    return (
      <section className="flex flex-col justify-between rounded-2xl border border-rose-200 bg-rose-50/60 p-6 lg:col-span-8">
        <div>
          <h2 className="font-display text-base font-semibold text-rose-900">7-Day Forecast</h2>
          <p className="mt-1 text-sm text-rose-700">{error}</p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-rose-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      </section>
    );
  }

  const days = forecast?.daily || [];

  return (
    <section className="rounded-2xl bg-white p-6 ambient-shadow lg:col-span-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-[#0b1c30]">7-Day Forecast</h2>
        <span className="text-xs text-[#64748b]">Daily outlook</span>
      </div>

      {days.length === 0 ? (
        <p className="text-sm text-[#64748b]">7-day forecast data is unavailable.</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {days.map((day, idx) => {
            const meta = getWeatherMeta(day.weatherCode, day.condition);
            return (
              <li
                key={day.date}
                className="grid grid-cols-12 items-center gap-2 py-3 text-sm first:pt-1 last:pb-1"
              >
                <span className="col-span-4 font-medium text-[#0b1c30] sm:col-span-3">
                  {formatDayLabel(day.date, idx)}
                </span>

                <div className="col-span-4 flex items-center gap-2 sm:col-span-4">
                  <WeatherIcon
                    code={day.weatherCode}
                    condition={meta.label}
                    className="h-5 w-5 shrink-0 text-[#006591]"
                  />
                  <span className="truncate text-xs text-[#3e4850] sm:text-sm">{meta.label}</span>
                </div>

                <div className="col-span-4 flex items-center justify-end gap-3 tabular-nums sm:col-span-5">
                  {day.precipitationProbabilityMax !== null &&
                    day.precipitationProbabilityMax !== undefined && (
                      <span className="hidden items-center gap-1 text-xs font-medium text-[#0ea5e9] sm:inline-flex">
                        <Droplets className="h-3.5 w-3.5" />
                        {day.precipitationProbabilityMax}%
                      </span>
                    )}
                  <span className="text-xs text-[#64748b] sm:text-sm">
                    {formatTemperature(day.tempMin)}
                  </span>
                  <span className="font-semibold text-[#0b1c30]">
                    {formatTemperature(day.tempMax)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
