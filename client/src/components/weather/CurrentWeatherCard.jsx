import { ArrowDown, ArrowUp, MapPin, RefreshCw } from 'lucide-react';
import { getWeatherMeta } from '../../utils/weatherCodes.js';
import {
  formatLocationName,
  formatTemperature,
  formatTime,
} from '../../utils/weatherFormatters.js';
import WeatherIcon from './WeatherIcon.jsx';

export default function CurrentWeatherCard({
  location,
  currentData,
  todayForecast,
  loading,
  error,
  onRetry,
}) {
  if (loading && !currentData) {
    return (
      <section className="rounded-2xl bg-gradient-to-br from-[#c9e6ff] to-[#dce9ff] p-6 md:p-8 ambient-shadow lg:col-span-8 animate-pulse">
        <div className="h-6 w-48 rounded-full bg-white/60" />
        <div className="mt-6 h-14 w-36 rounded-xl bg-white/60" />
        <div className="mt-8 h-4 w-64 rounded bg-white/50" />
      </section>
    );
  }

  if (error && !currentData) {
    return (
      <section className="flex flex-col justify-between rounded-2xl border border-rose-200 bg-rose-50/70 p-6 md:p-8 lg:col-span-8">
        <div>
          <h2 className="font-display text-lg font-semibold text-rose-900">
            Current weather unavailable
          </h2>
          <p className="mt-1 text-sm text-rose-700">{error}</p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-rose-700 shadow-xs transition hover:bg-rose-100"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      </section>
    );
  }

  const current = currentData?.current;
  if (!current) {
    return (
      <section className="rounded-2xl bg-gradient-to-br from-[#c9e6ff] to-[#dce9ff] p-6 md:p-8 ambient-shadow lg:col-span-8">
        <p className="text-sm text-[#3e4850]">Select a city to view current weather conditions.</p>
      </section>
    );
  }

  const meta = getWeatherMeta(current.weatherCode, current.condition);

  return (
    <section className="flex min-h-[250px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#c9e6ff] to-[#dce9ff] p-6 md:p-8 ambient-shadow lg:col-span-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-[#004c6e]">
            <MapPin className="h-3.5 w-3.5" />
            <span>{formatLocationName(location)}</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-4">
            <h1 className="font-display text-5xl font-semibold tracking-tight text-[#0b1c30] tabular-nums md:text-6xl">
              {formatTemperature(current.temperature)}
            </h1>
            <div>
              <p className="font-display text-xl font-semibold text-[#0b1c30]">{meta.label}</p>
              <p className="text-sm text-[#3e4850] tabular-nums">
                Feels like {formatTemperature(current.apparentTemperature)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-white/70 text-[#006591] shadow-xs">
          <WeatherIcon code={current.weatherCode} condition={meta.label} className="h-10 w-10" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0b1c30]/10 pt-4 text-sm text-[#0b1c30]">
        <div className="flex items-center gap-5 font-medium tabular-nums">
          {todayForecast && (
            <>
              <span className="inline-flex items-center gap-1">
                <ArrowUp className="h-4 w-4 text-[#006591]" />
                High: {formatTemperature(todayForecast.tempMax)}
              </span>
              <span className="inline-flex items-center gap-1">
                <ArrowDown className="h-4 w-4 text-[#006591]" />
                Low: {formatTemperature(todayForecast.tempMin)}
              </span>
            </>
          )}
        </div>

        {current.time && (
          <p className="text-xs font-medium text-[#004c6e] tabular-nums">
            Updated {formatTime(current.time)}
          </p>
        )}
      </div>
    </section>
  );
}
