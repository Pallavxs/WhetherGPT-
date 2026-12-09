import { sendSuccess } from '../../utils/apiResponse.js';
import {
  getAirQuality,
  getCurrentWeather,
  getHistoricalWeather,
  getWeatherForecast,
  searchCities,
} from './weather.service.js';

export async function search(req, res, next) {
  try {
    const results = await searchCities(req.query.query);
    return sendSuccess(res, {
      message: 'Cities retrieved',
      data: { results },
    });
  } catch (err) {
    next(err);
  }
}

export async function current(req, res, next) {
  try {
    const { latitude, longitude } = req.query;
    const weather = await getCurrentWeather(latitude, longitude);
    return sendSuccess(res, {
      message: 'Current weather retrieved',
      data: weather,
    });
  } catch (err) {
    next(err);
  }
}

export async function forecast(req, res, next) {
  try {
    const { latitude, longitude, days = 7 } = req.query;
    const data = await getWeatherForecast(latitude, longitude, days);
    return sendSuccess(res, {
      message: 'Weather forecast retrieved',
      data,
    });
  } catch (err) {
    next(err);
  }
}

export async function history(req, res, next) {
  try {
    const { latitude, longitude, startDate, endDate } = req.query;
    const data = await getHistoricalWeather(latitude, longitude, startDate, endDate);
    return sendSuccess(res, {
      message: 'Historical weather retrieved',
      data,
    });
  } catch (err) {
    next(err);
  }
}

export async function airQuality(req, res, next) {
  try {
    const { latitude, longitude } = req.query;
    const data = await getAirQuality(latitude, longitude);
    return sendSuccess(res, {
      message: 'Air quality retrieved',
      data,
    });
  } catch (err) {
    next(err);
  }
}
