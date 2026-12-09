import {
  fetchAirQualityData,
  fetchCurrentWeatherData,
  fetchForecastData,
  fetchGeocoding,
  fetchHistoricalData,
} from '../../integrations/weather/openMeteo.client.js';
import {
  mapAirQuality,
  mapCurrentWeather,
  mapForecast,
  mapGeocodingResults,
  mapHistoricalWeather,
} from '../../integrations/weather/weather.mapper.js';
import { MemoryCache } from '../../utils/memoryCache.js';

const cache = new MemoryCache(200);

const TTL = {
  search: 60 * 60 * 1000,
  current: 5 * 60 * 1000,
  forecast: 15 * 60 * 1000,
  airQuality: 15 * 60 * 1000,
  history: 6 * 60 * 60 * 1000,
};

async function withCache(key, ttlMs, loader) {
  const cached = cache.get(key);
  if (cached !== null) {
    return cached;
  }

  const fresh = await loader();
  cache.set(key, fresh, ttlMs);
  return fresh;
}

export function searchCities(query) {
  const normalized = query.trim().toLowerCase();
  return withCache(`search:${normalized}`, TTL.search, async () => {
    const raw = await fetchGeocoding(query.trim());
    return mapGeocodingResults(raw);
  });
}

export function getCurrentWeather(latitude, longitude) {
  return withCache(`current:${latitude}:${longitude}`, TTL.current, async () => {
    const raw = await fetchCurrentWeatherData(latitude, longitude);
    return mapCurrentWeather(raw);
  });
}

export function getWeatherForecast(latitude, longitude, days = 7) {
  return withCache(`forecast:${latitude}:${longitude}:${days}`, TTL.forecast, async () => {
    const raw = await fetchForecastData(latitude, longitude, days);
    return mapForecast(raw);
  });
}

export function getHistoricalWeather(latitude, longitude, startDate, endDate) {
  return withCache(
    `history:${latitude}:${longitude}:${startDate}:${endDate}`,
    TTL.history,
    async () => {
      const raw = await fetchHistoricalData(latitude, longitude, startDate, endDate);
      return mapHistoricalWeather(raw, startDate, endDate);
    }
  );
}

export function getAirQuality(latitude, longitude) {
  return withCache(`air:${latitude}:${longitude}`, TTL.airQuality, async () => {
    const raw = await fetchAirQualityData(latitude, longitude);
    return mapAirQuality(raw);
  });
}
