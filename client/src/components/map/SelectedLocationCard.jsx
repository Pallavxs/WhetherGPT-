import { BookmarkMinus, BookmarkPlus, Droplets, Loader2, MapPin, Wind } from 'lucide-react';
import { getWeatherMeta } from '../../utils/weatherCodes.js';
import { formatTemperature, formatTime } from '../../utils/weatherFormatters.js';
import WeatherIcon from '../weather/WeatherIcon.jsx';

export default function SelectedLocationCard({
  selectedMarker,
  isSavedMarker,
  loading,
  error,
  onAddMarker,
  onRemoveMarker,
}) {
  if (!selectedMarker) {
    return (
      <div className="rounded-2xl bg-white p-5 ambient-shadow">
        <p className="text-sm text-[#64748b]">
          Click anywhere on the map or search for a city to inspect live weather conditions.
        </p>
      </div>
    );
  }

  const w = selectedMarker.weather;
  const meta = w ? getWeatherMeta(w.weatherCode, w.condition) : null;

  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 ambient-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#006591]">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {[selectedMarker.region, selectedMarker.country].filter(Boolean).join(', ') ||
                'Map Coordinates'}
            </span>
          </div>
          <h2 className="mt-1 truncate font-display text-lg font-semibold text-[#0b1c30]">
            {selectedMarker.name || 'Selected Location'}
          </h2>
          <p className="text-xs text-[#64748b] tabular-nums">
            {selectedMarker.latitude.toFixed(4)}, {selectedMarker.longitude.toFixed(4)}
          </p>
        </div>

        {loading && <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#0ea5e9]" />}
      </div>

      {error && (
        <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
          {error}
        </div>
      )}

      {w && (
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-gradient-to-br from-[#c9e6ff]/70 to-[#eff4ff] p-4">
            <div>
              <p className="font-display text-3xl font-semibold text-[#0b1c30] tabular-nums">
                {formatTemperature(w.temperature)}
              </p>
              <p className="text-xs font-medium text-[#3e4850]">
                {meta?.label} · Feels like {formatTemperature(w.apparentTemperature)}
              </p>
            </div>
            <WeatherIcon
              code={w.weatherCode}
              condition={meta?.label}
              className="h-9 w-9 text-[#006591]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#eff4ff]/80 p-3">
              <div className="mb-1 flex items-center gap-1 text-[11px] text-[#64748b]">
                <Droplets className="h-3.5 w-3.5 text-[#0ea5e9]" />
                <span>Humidity</span>
              </div>
              <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
                {w.relativeHumidity !== null && w.relativeHumidity !== undefined
                  ? `${w.relativeHumidity}%`
                  : '—'}
              </p>
            </div>

            <div className="rounded-xl bg-[#eff4ff]/80 p-3">
              <div className="mb-1 flex items-center gap-1 text-[11px] text-[#64748b]">
                <Wind className="h-3.5 w-3.5 text-[#006591]" />
                <span>Wind</span>
              </div>
              <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
                {w.windSpeed !== null && w.windSpeed !== undefined
                  ? `${Math.round(w.windSpeed)} km/h`
                  : '—'}
              </p>
            </div>
          </div>

          {w.time && (
            <p className="text-[11px] text-[#64748b] tabular-nums">
              Updated {formatTime(w.time)}
            </p>
          )}
        </div>
      )}

      <div className="mt-4 border-t border-slate-100 pt-3">
        {isSavedMarker ? (
          <button
            type="button"
            onClick={() => onRemoveMarker(selectedMarker.id)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <BookmarkMinus className="h-3.5 w-3.5" />
            Remove Marker
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onAddMarker(selectedMarker)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0ea5e9] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#0284c7]"
          >
            <BookmarkPlus className="h-3.5 w-3.5" />
            Save to Map Markers
          </button>
        )}
      </div>
    </div>
  );
}
