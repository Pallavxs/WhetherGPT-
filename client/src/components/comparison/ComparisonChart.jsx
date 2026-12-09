import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function ComparisonChart({ comparisons }) {
  if (!comparisons || comparisons.length === 0) return null;

  const tempChartData = comparisons.map((item) => {
    const today = item.daily?.[0];
    return {
      city: item.city.name,
      temperature: item.current?.temperature ?? null,
      feelsLike: item.current?.apparentTemperature ?? null,
      maxTemp: today?.tempMax ?? null,
      minTemp: today?.tempMin ?? null,
    };
  });

  const rainChartData = comparisons.map((item) => {
    const today = item.daily?.[0];
    const tomorrow = item.daily?.[1];
    return {
      city: item.city.name,
      todayRain: today?.precipitationProbabilityMax ?? 0,
      tomorrowRain: tomorrow?.precipitationProbabilityMax ?? 0,
    };
  });

  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <div className="rounded-2xl bg-white p-6 ambient-shadow">
        <h2 className="mb-1 font-display text-base font-semibold text-[#0b1c30]">
          Temperature Comparison (°C)
        </h2>
        <p className="mb-4 text-xs text-[#64748b]">
          Current temperature, feels-like, and today&apos;s min/max range
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={tempChartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="city" tick={{ fontSize: 12, fill: '#3e4850' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} unit="°" />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="temperature" name="Current °C" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              <Bar dataKey="feelsLike" name="Feels Like °C" fill="#006591" radius={[6, 6, 0, 0]} />
              <Bar dataKey="maxTemp" name="Today High °C" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 ambient-shadow">
        <h2 className="mb-1 font-display text-base font-semibold text-[#0b1c30]">
          Precipitation Probability (%)
        </h2>
        <p className="mb-4 text-xs text-[#64748b]">
          Daily maximum rain probability for today and tomorrow
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rainChartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="city" tick={{ fontSize: 12, fill: '#3e4850' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748b' }} unit="%" />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="todayRain" name="Today %" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              <Bar dataKey="tomorrowRain" name="Tomorrow %" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
