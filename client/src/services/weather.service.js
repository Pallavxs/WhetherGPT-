import { api } from './api.js';

export async function searchCitiesRequest(query) {
  const response = await api.get('/weather/search', {
    params: { query },
  });
  return response.data;
}

export async function getCurrentWeatherRequest({ latitude, longitude }) {
  const response = await api.get('/weather/current', {
    params: { latitude, longitude },
  });
  return response.data;
}

export async function getWeatherForecastRequest({ latitude, longitude, days = 7 }) {
  const response = await api.get('/weather/forecast', {
    params: { latitude, longitude, days },
  });
  return response.data;
}

export async function getHistoricalWeatherRequest({ latitude, longitude, startDate, endDate }) {
  const response = await api.get('/weather/history', {
    params: { latitude, longitude, startDate, endDate },
  });
  return response.data;
}

export async function getAirQualityRequest({ latitude, longitude }) {
  const response = await api.get('/weather/air-quality', {
    params: { latitude, longitude },
  });
  return response.data;
}

export async function compareCitiesRequest(cities) {
  const response = await api.get('/weather/compare', {
    params: { cities: JSON.stringify(cities) },
  });
  return response.data;
}
