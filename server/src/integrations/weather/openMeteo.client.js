import { ApiError } from '../../utils/ApiError.js';

const REQUEST_TIMEOUT_MS = 8000;

const ENDPOINTS = {
  geocoding: 'https://geocoding-api.open-meteo.com/v1/search',
  forecast: 'https://api.open-meteo.com/v1/forecast',
  archive: 'https://archive-api.open-meteo.com/v1/archive',
  airQuality: 'https://air-quality-api.open-meteo.com/v1/air-quality',
};

async function requestJson(baseUrl, params) {
  const url = new URL(baseUrl);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value));
    }
  }

  let response;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      response = await fetch(url, {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        headers: { Accept: 'application/json' },
      });
      break;
    } catch (err) {
      if (attempt === 1) {
        if (err.name === 'TimeoutError' || err.name === 'AbortError') {
          throw new ApiError(504, 'Weather provider request timed out');
        }
        throw new ApiError(502, 'Unable to reach weather provider');
      }
    }
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new ApiError(502, 'Invalid response from weather provider');
  }

  if (!response.ok || data?.error) {
    const reason = data?.reason || 'Weather provider returned an error';
    const status = response.status >= 400 && response.status < 500 ? 400 : 502;
    throw new ApiError(status, reason);
  }

  return data;
}

export function fetchGeocoding(query, count = 8) {
  return requestJson(ENDPOINTS.geocoding, {
    name: query,
    count,
    language: 'en',
    format: 'json',
  });
}

export function fetchCurrentWeatherData(latitude, longitude) {
  return requestJson(ENDPOINTS.forecast, {
    latitude,
    longitude,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: 'uv_index,visibility',
    daily: 'sunrise,sunset,uv_index_max',
    forecast_days: 1,
    timezone: 'auto',
  });
}

export function fetchForecastData(latitude, longitude, days = 7) {
  return requestJson(ENDPOINTS.forecast, {
    latitude,
    longitude,
    hourly: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'wind_direction_10m_dominant',
    ].join(','),
    forecast_days: days,
    timezone: 'auto',
  });
}

export function fetchHistoricalData(latitude, longitude, startDate, endDate) {
  return requestJson(ENDPOINTS.archive, {
    latitude,
    longitude,
    start_date: startDate,
    end_date: endDate,
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'temperature_2m_mean',
      'precipitation_sum',
      'wind_speed_10m_max',
    ].join(','),
    timezone: 'auto',
  });
}

export function fetchAirQualityData(latitude, longitude) {
  return requestJson(ENDPOINTS.airQuality, {
    latitude,
    longitude,
    current: [
      'european_aqi',
      'us_aqi',
      'pm10',
      'pm2_5',
      'carbon_monoxide',
      'nitrogen_dioxide',
      'ozone',
    ].join(','),
    timezone: 'auto',
  });
}
