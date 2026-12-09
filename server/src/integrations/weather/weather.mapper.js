const WMO_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
};

function describeWeatherCode(code) {
  return WMO_CODES[code] ?? 'Unknown';
}

export function mapGeocodingResults(data) {
  if (!Array.isArray(data?.results)) {
    return [];
  }

  return data.results.map((item) => ({
    id: item.id,
    name: item.name,
    country: item.country || null,
    countryCode: item.country_code || null,
    region: item.admin1 || null,
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone || null,
  }));
}

export function mapCurrentWeather(data) {
  const current = data?.current || {};
  const hourly = data?.hourly || {};
  const daily = data?.daily || {};

  let uvIndex = null;
  let visibility = null;
  if (Array.isArray(hourly.time) && current.time) {
    const hourPrefix = current.time.slice(0, 13);
    const idx = hourly.time.findIndex((t) => t.startsWith(hourPrefix));
    if (idx !== -1) {
      uvIndex = hourly.uv_index?.[idx] ?? null;
      visibility = hourly.visibility?.[idx] ?? null;
    }
  }

  return {
    location: {
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
    },
    current: {
      time: current.time ?? null,
      temperature: current.temperature_2m ?? null,
      apparentTemperature: current.apparent_temperature ?? null,
      relativeHumidity: current.relative_humidity_2m ?? null,
      precipitation: current.precipitation ?? null,
      weatherCode: current.weather_code ?? null,
      condition: describeWeatherCode(current.weather_code),
      windSpeed: current.wind_speed_10m ?? null,
      windDirection: current.wind_direction_10m ?? null,
      windGusts: current.wind_gusts_10m ?? null,
      pressure: current.pressure_msl ?? null,
      cloudCover: current.cloud_cover ?? null,
      isDay: current.is_day === 1,
      uvIndex,
      visibility,
      sunrise: daily.sunrise?.[0] ?? null,
      sunset: daily.sunset?.[0] ?? null,
    },
  };
}

export function mapForecast(data) {
  const hourly = data?.hourly || {};
  const daily = data?.daily || {};

  const hourlyItems = (hourly.time || []).map((time, i) => ({
    time,
    temperature: hourly.temperature_2m?.[i] ?? null,
    apparentTemperature: hourly.apparent_temperature?.[i] ?? null,
    relativeHumidity: hourly.relative_humidity_2m?.[i] ?? null,
    precipitationProbability: hourly.precipitation_probability?.[i] ?? null,
    precipitation: hourly.precipitation?.[i] ?? null,
    weatherCode: hourly.weather_code?.[i] ?? null,
    condition: describeWeatherCode(hourly.weather_code?.[i]),
    windSpeed: hourly.wind_speed_10m?.[i] ?? null,
    windDirection: hourly.wind_direction_10m?.[i] ?? null,
  }));

  const dailyItems = (daily.time || []).map((date, i) => ({
    date,
    weatherCode: daily.weather_code?.[i] ?? null,
    condition: describeWeatherCode(daily.weather_code?.[i]),
    tempMax: daily.temperature_2m_max?.[i] ?? null,
    tempMin: daily.temperature_2m_min?.[i] ?? null,
    apparentTempMax: daily.apparent_temperature_max?.[i] ?? null,
    apparentTempMin: daily.apparent_temperature_min?.[i] ?? null,
    sunrise: daily.sunrise?.[i] ?? null,
    sunset: daily.sunset?.[i] ?? null,
    uvIndexMax: daily.uv_index_max?.[i] ?? null,
    precipitationSum: daily.precipitation_sum?.[i] ?? null,
    precipitationProbabilityMax: daily.precipitation_probability_max?.[i] ?? null,
    windSpeedMax: daily.wind_speed_10m_max?.[i] ?? null,
    windDirectionDominant: daily.wind_direction_10m_dominant?.[i] ?? null,
  }));

  return {
    location: {
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
    },
    hourly: hourlyItems,
    daily: dailyItems,
  };
}

export function mapHistoricalWeather(data, startDate, endDate) {
  const daily = data?.daily || {};

  const items = (daily.time || []).map((date, i) => ({
    date,
    weatherCode: daily.weather_code?.[i] ?? null,
    condition: describeWeatherCode(daily.weather_code?.[i]),
    tempMax: daily.temperature_2m_max?.[i] ?? null,
    tempMin: daily.temperature_2m_min?.[i] ?? null,
    tempMean: daily.temperature_2m_mean?.[i] ?? null,
    precipitationSum: daily.precipitation_sum?.[i] ?? null,
    windSpeedMax: daily.wind_speed_10m_max?.[i] ?? null,
  }));

  return {
    location: {
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
    },
    startDate,
    endDate,
    daily: items,
  };
}

export function mapAirQuality(data) {
  const current = data?.current || {};
  const hasEuAqi = current.european_aqi !== undefined && current.european_aqi !== null;
  const hasUsAqi = current.us_aqi !== undefined && current.us_aqi !== null;

  return {
    location: {
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
    },
    time: current.time ?? null,
    indexType: hasEuAqi ? 'european_aqi' : hasUsAqi ? 'us_aqi' : null,
    aqi: hasEuAqi ? current.european_aqi : hasUsAqi ? current.us_aqi : null,
    europeanAqi: current.european_aqi ?? null,
    usAqi: current.us_aqi ?? null,
    measurements: {
      pm2_5: current.pm2_5 ?? null,
      pm10: current.pm10 ?? null,
      carbonMonoxide: current.carbon_monoxide ?? null,
      nitrogenDioxide: current.nitrogen_dioxide ?? null,
      ozone: current.ozone ?? null,
    },
  };
}
