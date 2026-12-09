import { formatTemperature } from '../../utils/weatherFormatters.js';

export default function ComparisonMetrics({ comparisons }) {
  if (!comparisons || comparisons.length === 0) return null;

  const rows = [
    {
      label: 'Temperature',
      render: (item) => formatTemperature(item.current?.temperature),
    },
    {
      label: 'Feels Like',
      render: (item) => formatTemperature(item.current?.apparentTemperature),
    },
    {
      label: 'Humidity',
      render: (item) =>
        item.current?.relativeHumidity !== null && item.current?.relativeHumidity !== undefined
          ? `${item.current.relativeHumidity}%`
          : '—',
    },
    {
      label: 'Wind Speed',
      render: (item) =>
        item.current?.windSpeed !== null && item.current?.windSpeed !== undefined
          ? `${Math.round(item.current.windSpeed)} km/h`
          : '—',
    },
    {
      label: 'Pressure',
      render: (item) =>
        item.current?.pressure !== null && item.current?.pressure !== undefined
          ? `${Math.round(item.current.pressure)} hPa`
          : '—',
    },
    {
      label: 'UV Index',
      render: (item) =>
        item.current?.uvIndex !== null && item.current?.uvIndex !== undefined
          ? Number(item.current.uvIndex).toFixed(1)
          : '—',
    },
    {
      label: 'Air Quality',
      render: (item) => {
        const aq = item.airQuality;
        if (aq?.aqi === null || aq?.aqi === undefined) return '—';
        const label = aq.indexType === 'us_aqi' ? 'US AQI' : 'EU AQI';
        return `${Math.round(aq.aqi)} (${label})`;
      },
    },
    {
      label: 'PM2.5',
      render: (item) =>
        item.airQuality?.measurements?.pm2_5 !== null &&
        item.airQuality?.measurements?.pm2_5 !== undefined
          ? `${Number(item.airQuality.measurements.pm2_5).toFixed(1)} µg/m³`
          : '—',
    },
    {
      label: 'PM10',
      render: (item) =>
        item.airQuality?.measurements?.pm10 !== null &&
        item.airQuality?.measurements?.pm10 !== undefined
          ? `${Number(item.airQuality.measurements.pm10).toFixed(1)} µg/m³`
          : '—',
    },
  ];

  return (
    <section className="rounded-2xl bg-white p-6 ambient-shadow">
      <h2 className="mb-4 font-display text-base font-semibold text-[#0b1c30]">
        Side-by-Side Metrics &amp; Air Quality
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              <th className="py-3 pr-4">Metric</th>
              {comparisons.map((item) => (
                <th key={`${item.city.latitude}-${item.city.longitude}`} className="px-4 py-3">
                  {item.city.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="py-3 pr-4 font-medium text-[#3e4850]">{row.label}</td>
                {comparisons.map((item) => (
                  <td
                    key={`${row.label}-${item.city.latitude}-${item.city.longitude}`}
                    className="px-4 py-3 font-semibold text-[#0b1c30] tabular-nums"
                  >
                    {row.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
