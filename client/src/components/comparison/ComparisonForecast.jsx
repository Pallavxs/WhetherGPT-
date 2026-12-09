import { Droplets } from 'lucide-react';
import { getWeatherMeta } from '../../utils/weatherCodes.js';
import { formatDayLabel, formatTemperature } from '../../utils/weatherFormatters.js';
import WeatherIcon from '../weather/WeatherIcon.jsx';

export default function ComparisonForecast({ comparisons }) {
  if (!comparisons || comparisons.length === 0) return null;

  const baseDays = comparisons.find((c) => c.daily?.length > 0)?.daily || [];
  if (baseDays.length === 0) return null;

  return (
    <section className="rounded-2xl bg-white p-6 ambient-shadow">
      <h2 className="mb-4 font-display text-base font-semibold text-[#0b1c30]">
        7-Day Forecast Comparison
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              <th className="py-3 pr-4">Day</th>
              {comparisons.map((item) => (
                <th key={`${item.city.latitude}-${item.city.longitude}`} className="px-4 py-3">
                  {item.city.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {baseDays.map((day, dayIdx) => (
              <tr key={day.date}>
                <td className="py-3 pr-4 font-medium text-[#0b1c30]">
                  {formatDayLabel(day.date, dayIdx)}
                </td>
                {comparisons.map((item) => {
                  const d = item.daily?.[dayIdx];
                  if (!d) {
                    return (
                      <td
                        key={`${day.date}-${item.city.latitude}-${item.city.longitude}`}
                        className="px-4 py-3 text-slate-400"
                      >
                        —
                      </td>
                    );
                  }
                  const meta = getWeatherMeta(d.weatherCode, d.condition);
                  return (
                    <td
                      key={`${day.date}-${item.city.latitude}-${item.city.longitude}`}
                      className="px-4 py-3"
                    >
                      <div className="flex items-center gap-2">
                        <WeatherIcon
                          code={d.weatherCode}
                          condition={meta.label}
                          className="h-4 w-4 shrink-0 text-[#006591]"
                        />
                        <span className="font-semibold text-[#0b1c30] tabular-nums">
                          {formatTemperature(d.tempMin)} / {formatTemperature(d.tempMax)}
                        </span>
                        {d.precipitationProbabilityMax !== null &&
                          d.precipitationProbabilityMax !== undefined && (
                            <span className="inline-flex items-center gap-0.5 text-xs text-[#0ea5e9] tabular-nums">
                              <Droplets className="h-3 w-3" />
                              {d.precipitationProbabilityMax}%
                            </span>
                          )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
