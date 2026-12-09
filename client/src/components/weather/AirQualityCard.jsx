import { RefreshCw, Wind } from 'lucide-react';
import { getAqiCategory } from '../../utils/weatherFormatters.js';

export default function AirQualityCard({ airQuality, loading, error, onRetry }) {
  if (loading && !airQuality) {
    return (
      <section className="rounded-2xl bg-white p-6 ambient-shadow lg:col-span-4 animate-pulse">
        <div className="h-5 w-32 rounded bg-slate-200" />
        <div className="mt-4 h-10 w-24 rounded bg-slate-200" />
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="h-16 rounded-xl bg-slate-100" />
          <div className="h-16 rounded-xl bg-slate-100" />
        </div>
      </section>
    );
  }

  if (error && !airQuality) {
    return (
      <section className="flex flex-col justify-between rounded-2xl border border-rose-200 bg-rose-50/60 p-6 lg:col-span-4">
        <div>
          <h2 className="font-display text-base font-semibold text-rose-900">Air Quality</h2>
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

  const indexLabel =
    airQuality?.indexType === 'us_aqi'
      ? 'US AQI'
      : airQuality?.indexType === 'european_aqi'
      ? 'European AQI'
      : 'AQI';
  const category = getAqiCategory(airQuality?.aqi, airQuality?.indexType);
  const m = airQuality?.measurements || {};

  const pollutants = [
    { label: 'PM2.5', value: m.pm2_5, unit: 'µg/m³' },
    { label: 'PM10', value: m.pm10, unit: 'µg/m³' },
    { label: 'CO', value: m.carbonMonoxide, unit: 'µg/m³' },
    { label: 'NO₂', value: m.nitrogenDioxide, unit: 'µg/m³' },
    { label: 'O₃', value: m.ozone, unit: 'µg/m³' },
  ].filter((item) => item.value !== null && item.value !== undefined);

  return (
    <section className="flex flex-col justify-between rounded-2xl bg-white p-6 ambient-shadow ambient-shadow-hover transition-shadow lg:col-span-4">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-[#006c49]" />
            <h2 className="font-display text-base font-semibold text-[#0b1c30]">Air Quality</h2>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${category.badgeClass}`}>
            {category.label}
          </span>
        </div>

        <div className="mb-4 flex items-baseline gap-2">
          <span className="font-display text-3xl font-semibold text-[#0b1c30] tabular-nums">
            {airQuality?.aqi !== null && airQuality?.aqi !== undefined ? Math.round(airQuality.aqi) : '—'}
          </span>
          <span className="text-xs font-medium text-[#64748b]">{indexLabel}</span>
        </div>
      </div>

      {pollutants.length > 0 ? (
        <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
          {pollutants.map((item) => (
            <div key={item.label} className="rounded-xl bg-[#eff4ff]/80 px-3 py-2">
              <span className="block text-[11px] font-medium text-[#64748b]">{item.label}</span>
              <span className="text-sm font-semibold text-[#0b1c30] tabular-nums">
                {Number(item.value).toFixed(1)}{' '}
                <span className="text-[11px] font-normal text-[#64748b]">{item.unit}</span>
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="border-t border-slate-100 pt-4 text-xs text-[#64748b]">
          Pollutant breakdown is unavailable for this location.
        </p>
      )}
    </section>
  );
}
