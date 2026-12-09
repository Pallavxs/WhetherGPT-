import { X } from 'lucide-react';
import { getWeatherMeta } from '../../utils/weatherCodes.js';
import { formatTemperature, getAqiCategory } from '../../utils/weatherFormatters.js';
import WeatherIcon from '../weather/WeatherIcon.jsx';

export default function ComparisonCard({ item, index, canRemove, onRemove }) {
  const { city, current, daily, airQuality, errors } = item;
  const today = daily?.[0] || null;
  const meta = current ? getWeatherMeta(current.weatherCode, current.condition) : null;
  const aqiCategory = getAqiCategory(airQuality?.aqi, airQuality?.indexType);
  const aqiLabel =
    airQuality?.indexType === 'us_aqi'
      ? 'US AQI'
      : airQuality?.indexType === 'european_aqi'
      ? 'EU AQI'
      : 'AQI';

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 ambient-shadow ambient-shadow-hover transition-shadow">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                index === 0
                  ? 'bg-[#c9e6ff] text-[#001e2f]'
                  : 'bg-[#eff4ff] text-[#3e4850]'
              }`}
            >
              {index === 0 ? 'Primary' : `City ${index + 1}`}
            </span>
            <h2 className="mt-2 truncate font-display text-lg font-semibold text-[#0b1c30]">
              {city.name}
            </h2>
            <p className="truncate text-xs text-[#64748b]">
              {[city.region, city.country].filter(Boolean).join(', ') ||
                `${city.latitude.toFixed(2)}, ${city.longitude.toFixed(2)}`}
            </p>
          </div>

          {canRemove && (
            <button
              type="button"
              onClick={() => onRemove(city)}
              aria-label={`Remove ${city.name}`}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {current ? (
          <>
            <div className="my-5 flex items-center justify-between">
              <span className="font-display text-4xl font-semibold text-[#0b1c30] tabular-nums">
                {formatTemperature(current.temperature)}
              </span>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eff4ff] text-[#006591]">
                <WeatherIcon
                  code={current.weatherCode}
                  condition={meta?.label}
                  className="h-8 w-8"
                />
              </div>
            </div>

            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#0b1c30]">{meta?.label}</span>
              {airQuality?.aqi !== null && airQuality?.aqi !== undefined ? (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums ${aqiCategory.badgeClass}`}
                >
                  {aqiLabel} {Math.round(airQuality.aqi)} · {aqiCategory.label}
                </span>
              ) : (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-500">
                  AQI Unavailable
                </span>
              )}
            </div>
          </>
        ) : (
          <p className="my-6 text-sm text-rose-600">
            {errors?.current || 'Current weather unavailable'}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-[#64748b] tabular-nums">
        <span>
          Feels like{' '}
          <strong className="font-semibold text-[#0b1c30]">
            {formatTemperature(current?.apparentTemperature)}
          </strong>
        </span>
        {today && (
          <span>
            H: <strong className="font-semibold text-[#0b1c30]">{formatTemperature(today.tempMax)}</strong>{' '}
            / L: <strong className="font-semibold text-[#0b1c30]">{formatTemperature(today.tempMin)}</strong>
          </span>
        )}
      </div>
    </article>
  );
}
