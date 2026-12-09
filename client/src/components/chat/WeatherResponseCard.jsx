import { CloudRain, Thermometer, Wind } from 'lucide-react';
import { formatTemperature } from '../../utils/weatherFormatters.js';

export default function WeatherResponseCard({ card }) {
  if (!card) return null;

  if (card.type === 'current') {
    return (
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-xl bg-[#eff4ff] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs text-[#3e4850]">
            <Thermometer className="h-3.5 w-3.5 text-[#006591]" />
            <span>Temperature</span>
          </div>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {formatTemperature(card.temperature)}
          </p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">Condition</span>
          <p className="truncate text-sm font-semibold text-[#0b1c30]">{card.condition || '—'}</p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">Humidity</span>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {card.humidity !== null && card.humidity !== undefined ? `${card.humidity}%` : '—'}
          </p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs text-[#3e4850]">
            <Wind className="h-3.5 w-3.5 text-[#006591]" />
            <span>Wind</span>
          </div>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {card.windSpeed !== null && card.windSpeed !== undefined ? `${Math.round(card.windSpeed)} km/h` : '—'}
          </p>
        </div>
      </div>
    );
  }

  if (card.type === 'forecast') {
    return (
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">Temp Range</span>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {formatTemperature(card.tempMin)} – {formatTemperature(card.tempMax)}
          </p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs text-[#3e4850]">
            <CloudRain className="h-3.5 w-3.5 text-[#0ea5e9]" />
            <span>Rain Prob.</span>
          </div>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {card.precipitationProbability !== null && card.precipitationProbability !== undefined
              ? `${card.precipitationProbability}%`
              : '—'}
          </p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">Condition</span>
          <p className="truncate text-sm font-semibold text-[#0b1c30]">{card.condition || '—'}</p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">Max Wind</span>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {card.windSpeedMax !== null && card.windSpeedMax !== undefined
              ? `${Math.round(card.windSpeedMax)} km/h`
              : '—'}
          </p>
        </div>
      </div>
    );
  }

  if (card.type === 'air_quality') {
    return (
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">
            {card.indexType === 'us_aqi' ? 'US AQI' : 'European AQI'}
          </span>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {card.aqi ?? '—'}
          </p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">PM2.5</span>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {card.pm2_5 !== null && card.pm2_5 !== undefined ? `${card.pm2_5} µg/m³` : '—'}
          </p>
        </div>

        <div className="rounded-xl bg-[#eff4ff] p-3">
          <span className="mb-1 block text-xs text-[#3e4850]">PM10</span>
          <p className="font-display text-sm font-semibold text-[#0b1c30] tabular-nums">
            {card.pm10 !== null && card.pm10 !== undefined ? `${card.pm10} µg/m³` : '—'}
          </p>
        </div>
      </div>
    );
  }

  return null;
}
