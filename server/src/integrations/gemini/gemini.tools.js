import {
  getAirQuality,
  getCurrentWeather,
  getHistoricalWeather,
  getWeatherForecast,
  searchCities,
} from '../../modules/weather/weather.service.js';

export const WEATHER_TOOL_DECLARATIONS = [
  {
    name: 'search_locations',
    description: 'Search for a city or location by name to get matching places and coordinates.',
    parametersJsonSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'City or place name to search for (minimum 2 characters).',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_current_weather',
    description:
      'Get current weather conditions (temperature, feels-like, humidity, wind, pressure, UV, visibility, sunrise/sunset) for a city or coordinates.',
    parametersJsonSchema: {
      type: 'object',
      properties: {
        city: { type: 'string', description: 'City name if coordinates are not provided.' },
        latitude: { type: 'number', description: 'Latitude (-90 to 90).' },
        longitude: { type: 'number', description: 'Longitude (-180 to 180).' },
      },
    },
  },
  {
    name: 'get_weather_forecast',
    description: 'Get hourly and daily weather forecast (up to 7 days) for a city or coordinates.',
    parametersJsonSchema: {
      type: 'object',
      properties: {
        city: { type: 'string', description: 'City name if coordinates are not provided.' },
        latitude: { type: 'number', description: 'Latitude (-90 to 90).' },
        longitude: { type: 'number', description: 'Longitude (-180 to 180).' },
        days: { type: 'integer', description: 'Number of forecast days (1 to 7). Defaults to 7.' },
      },
    },
  },
  {
    name: 'get_air_quality',
    description: 'Get current air quality index (European/US AQI) and pollutant levels (PM2.5, PM10, CO, NO2, O3).',
    parametersJsonSchema: {
      type: 'object',
      properties: {
        city: { type: 'string', description: 'City name if coordinates are not provided.' },
        latitude: { type: 'number', description: 'Latitude (-90 to 90).' },
        longitude: { type: 'number', description: 'Longitude (-180 to 180).' },
      },
    },
  },
  {
    name: 'get_historical_weather',
    description: 'Get historical daily weather observations for a city or coordinates between startDate and endDate (YYYY-MM-DD).',
    parametersJsonSchema: {
      type: 'object',
      properties: {
        city: { type: 'string', description: 'City name if coordinates are not provided.' },
        latitude: { type: 'number', description: 'Latitude (-90 to 90).' },
        longitude: { type: 'number', description: 'Longitude (-180 to 180).' },
        startDate: { type: 'string', description: 'Start date in YYYY-MM-DD format.' },
        endDate: { type: 'string', description: 'End date in YYYY-MM-DD format.' },
      },
      required: ['startDate', 'endDate'],
    },
  },
];

function validateCoordinates(latitude, longitude) {
  if (
    typeof latitude !== 'number' ||
    typeof longitude !== 'number' ||
    Number.isNaN(latitude) ||
    Number.isNaN(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    throw new Error('Invalid latitude or longitude');
  }
}

async function resolveCoordinates(args, fallbackLocation) {
  if (args.latitude !== undefined && args.longitude !== undefined) {
    const lat = Number(args.latitude);
    const lon = Number(args.longitude);
    validateCoordinates(lat, lon);
    return { latitude: lat, longitude: lon, label: args.city || null };
  }

  const cityQuery = typeof args.city === 'string' ? args.city.trim() : '';
  if (cityQuery.length >= 2) {
    const matches = await searchCities(cityQuery);
    if (!matches.length) {
      throw new Error(`No location found matching "${cityQuery}"`);
    }
    const top = matches[0];
    return {
      latitude: top.latitude,
      longitude: top.longitude,
      label: [top.name, top.region, top.country].filter(Boolean).join(', '),
    };
  }

  if (
    fallbackLocation &&
    typeof fallbackLocation.latitude === 'number' &&
    typeof fallbackLocation.longitude === 'number'
  ) {
    validateCoordinates(fallbackLocation.latitude, fallbackLocation.longitude);
    return {
      latitude: fallbackLocation.latitude,
      longitude: fallbackLocation.longitude,
      label: [fallbackLocation.name, fallbackLocation.region, fallbackLocation.country]
        .filter(Boolean)
        .join(', '),
    };
  }

  throw new Error('Either a valid city name or latitude/longitude is required');
}

function validateDateRange(startDate, endDate) {
  const isoRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoRegex.test(startDate) || !isoRegex.test(endDate)) {
    throw new Error('startDate and endDate must be in YYYY-MM-DD format');
  }
  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  today.setUTCHours(23, 59, 59, 999);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    throw new Error('Invalid date range');
  }
  if (start > end) {
    throw new Error('startDate must be before or equal to endDate');
  }
  if (end > today) {
    throw new Error('endDate cannot be in the future');
  }
  if ((end - start) / (1000 * 60 * 60 * 24) > 366) {
    throw new Error('Historical date range cannot exceed 366 days');
  }
}

export async function executeWeatherTool(name, rawArgs = {}, fallbackLocation = null) {
  const args = rawArgs && typeof rawArgs === 'object' ? rawArgs : {};

  switch (name) {
    case 'search_locations': {
      const query = typeof args.query === 'string' ? args.query.trim() : '';
      if (query.length < 2 || query.length > 100) {
        throw new Error('Search query must be between 2 and 100 characters');
      }
      const results = await searchCities(query);
      return {
        result: { results: results.slice(0, 5) },
        card: null,
      };
    }

    case 'get_current_weather': {
      const loc = await resolveCoordinates(args, fallbackLocation);
      const data = await getCurrentWeather(loc.latitude, loc.longitude);
      return {
        result: { locationName: loc.label, ...data },
        card: {
          type: 'current',
          locationName: loc.label || `${loc.latitude.toFixed(2)}, ${loc.longitude.toFixed(2)}`,
          temperature: data.current.temperature,
          apparentTemperature: data.current.apparentTemperature,
          condition: data.current.condition,
          humidity: data.current.relativeHumidity,
          windSpeed: data.current.windSpeed,
        },
      };
    }

    case 'get_weather_forecast': {
      const loc = await resolveCoordinates(args, fallbackLocation);
      const days = args.days !== undefined ? Number(args.days) : 7;
      if (!Number.isInteger(days) || days < 1 || days > 7) {
        throw new Error('days must be an integer between 1 and 7');
      }
      const data = await getWeatherForecast(loc.latitude, loc.longitude, days);
      const tomorrow = data.daily[1] || data.daily[0] || null;
      return {
        result: {
          locationName: loc.label,
          location: data.location,
          daily: data.daily,
          hourlyNext24: data.hourly.slice(0, 24),
        },
        card: tomorrow
          ? {
              type: 'forecast',
              locationName: loc.label || `${loc.latitude.toFixed(2)}, ${loc.longitude.toFixed(2)}`,
              date: tomorrow.date,
              condition: tomorrow.condition,
              tempMin: tomorrow.tempMin,
              tempMax: tomorrow.tempMax,
              precipitationProbability: tomorrow.precipitationProbabilityMax,
              windSpeedMax: tomorrow.windSpeedMax,
            }
          : null,
      };
    }

    case 'get_air_quality': {
      const loc = await resolveCoordinates(args, fallbackLocation);
      const data = await getAirQuality(loc.latitude, loc.longitude);
      return {
        result: { locationName: loc.label, ...data },
        card: {
          type: 'air_quality',
          locationName: loc.label || `${loc.latitude.toFixed(2)}, ${loc.longitude.toFixed(2)}`,
          indexType: data.indexType,
          aqi: data.aqi,
          pm2_5: data.measurements?.pm2_5 ?? null,
          pm10: data.measurements?.pm10 ?? null,
        },
      };
    }

    case 'get_historical_weather': {
      const loc = await resolveCoordinates(args, fallbackLocation);
      validateDateRange(args.startDate, args.endDate);
      const data = await getHistoricalWeather(
        loc.latitude,
        loc.longitude,
        args.startDate,
        args.endDate
      );
      return {
        result: { locationName: loc.label, ...data },
        card: null,
      };
    }

    default:
      throw new Error(`Unsupported tool requested: ${name}`);
  }
}
