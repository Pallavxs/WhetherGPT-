import { Droplets, Wind } from 'lucide-react';
import { getWeatherMeta } from '../../utils/weatherCodes.js';
import { formatTemperature, formatTime } from '../../utils/weatherFormatters.js';

export default function MapWeatherPopup({ marker }) {
  const w = marker.weather;
  const meta = w ? getWeatherMeta(w.weatherCode, w.condition) : null;

  return (
    <div className="min-w-[190px] space-y-2 p-0.5 text-[#0b1c30]">
      <div>
        <p className="font-display text-sm font-semibold">{marker.name || 'Selected Location'}</p>
        <p className="text-[11px] text-[#64748b] tabular-nums">
          {marker.latitude.toFixed(2)}, {marker.longitude.toFixed(2)}
        </p>
      </div>

      {w ? (
        <>
          <div className="flex items-baseline justify-between border-y border-slate-100 py-1.5">
            <span className="font-display text-xl font-bold tabular-nums">
              {formatTemperature(w.temperature)}
            </span>
            <span className="text-xs font-medium text-[#006591]">{meta?.label}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] text-[#3e4850] tabular-nums">
            <span>Feels: {formatTemperature(w.apparentTemperature)}</span>
            <span className="inline-flex items-center gap-1">
              <Droplets className="h-3 w-3 text-[#0ea5e9]" />
              {w.relativeHumidity ?? '—'}%
            </span>
            <span className="inline-flex items-center gap-1">
              <Wind className="h-3 w-3 text-[#006591]" />
              {w.windSpeed !== null && w.windSpeed !== undefined ? `${Math.round(w.windSpeed)} km/h` : '—'}
            </span>
            <span>{w.time ? formatTime(w.time) : ''}</span>
          </div>
        </>
      ) : (
        <p className="text-xs text-[#64748b]">Click marker to load current weather.</p>
      )}
    </div>
  );
}
