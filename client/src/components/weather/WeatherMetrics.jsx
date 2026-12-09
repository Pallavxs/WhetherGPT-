import { Cloud, Compass, Droplets, Eye, Gauge, Sun, Wind } from 'lucide-react';
import { formatVisibility, formatWindDirection } from '../../utils/weatherFormatters.js';

export default function WeatherMetrics({ currentData, loading }) {
  if (loading && !currentData) {
    return (
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-12 lg:grid-cols-7">
        {Array.from({ length: 7 }).map((_, idx) => (
          <div key={idx} className="h-24 rounded-2xl bg-white p-4 ambient-shadow animate-pulse" />
        ))}
      </section>
    );
  }

  const c = currentData?.current;
  if (!c) return null;

  const visibilityText = formatVisibility(c.visibility);

  const metrics = [
    {
      label: 'Humidity',
      value: c.relativeHumidity !== null && c.relativeHumidity !== undefined ? `${c.relativeHumidity}%` : null,
      icon: Droplets,
      color: 'text-[#0ea5e9]',
    },
    {
      label: 'Wind Speed',
      value: c.windSpeed !== null && c.windSpeed !== undefined ? `${Math.round(c.windSpeed)} km/h` : null,
      icon: Wind,
      color: 'text-[#006591]',
    },
    {
      label: 'Wind Dir',
      value: c.windDirection !== null && c.windDirection !== undefined ? formatWindDirection(c.windDirection) : null,
      icon: Compass,
      color: 'text-[#006591]',
    },
    {
      label: 'Pressure',
      value: c.pressure !== null && c.pressure !== undefined ? `${Math.round(c.pressure)} hPa` : null,
      icon: Gauge,
      color: 'text-indigo-500',
    },
    {
      label: 'UV Index',
      value: c.uvIndex !== null && c.uvIndex !== undefined ? `${Number(c.uvIndex).toFixed(1)}` : null,
      icon: Sun,
      color: 'text-amber-500',
    },
    {
      label: 'Visibility',
      value: visibilityText,
      icon: Eye,
      color: 'text-teal-600',
    },
    {
      label: 'Cloud Cover',
      value: c.cloudCover !== null && c.cloudCover !== undefined ? `${c.cloudCover}%` : null,
      icon: Cloud,
      color: 'text-slate-500',
    },
  ].filter((m) => m.value !== null);

  if (metrics.length === 0) return null;

  return (
    <section
      aria-label="Weather metrics"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-12 lg:grid-cols-4 xl:grid-cols-7"
    >
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="flex flex-col justify-between rounded-2xl bg-white p-4 ambient-shadow ambient-shadow-hover transition-shadow"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748b]">{label}</span>
            <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
          </div>
          <p className="font-display text-lg font-semibold text-[#0b1c30] tabular-nums">{value}</p>
        </div>
      ))}
    </section>
  );
}
