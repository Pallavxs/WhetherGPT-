export const WEATHER_CODE_MAP = {
  0: { label: 'Clear sky', type: 'clear' },
  1: { label: 'Mainly clear', type: 'clear' },
  2: { label: 'Partly cloudy', type: 'partly-cloudy' },
  3: { label: 'Overcast', type: 'cloudy' },
  45: { label: 'Fog', type: 'fog' },
  48: { label: 'Rime fog', type: 'fog' },
  51: { label: 'Light drizzle', type: 'drizzle' },
  53: { label: 'Moderate drizzle', type: 'drizzle' },
  55: { label: 'Dense drizzle', type: 'drizzle' },
  61: { label: 'Slight rain', type: 'rain' },
  63: { label: 'Moderate rain', type: 'rain' },
  65: { label: 'Heavy rain', type: 'rain' },
  71: { label: 'Slight snow', type: 'snow' },
  73: { label: 'Moderate snow', type: 'snow' },
  75: { label: 'Heavy snow', type: 'snow' },
  80: { label: 'Rain showers', type: 'rain' },
  81: { label: 'Moderate showers', type: 'rain' },
  82: { label: 'Violent showers', type: 'rain' },
  95: { label: 'Thunderstorm', type: 'storm' },
  96: { label: 'Thunderstorm with hail', type: 'storm' },
  99: { label: 'Severe thunderstorm', type: 'storm' },
};

export function getWeatherMeta(code, fallbackCondition) {
  const entry = WEATHER_CODE_MAP[code];
  if (entry) return entry;
  return {
    label: fallbackCondition || 'Unknown',
    type: 'cloudy',
  };
}
