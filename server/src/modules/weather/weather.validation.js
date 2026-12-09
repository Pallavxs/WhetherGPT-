import { query } from 'express-validator';

export const searchValidation = [
  query('query')
    .trim()
    .notEmpty()
    .withMessage('Search query is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Search query must be between 2 and 100 characters'),
];

export const coordinatesValidation = [
  query('latitude')
    .notEmpty()
    .withMessage('latitude is required')
    .isFloat({ min: -90, max: 90 })
    .withMessage('latitude must be between -90 and 90')
    .toFloat(),
  query('longitude')
    .notEmpty()
    .withMessage('longitude is required')
    .isFloat({ min: -180, max: 180 })
    .withMessage('longitude must be between -180 and 180')
    .toFloat(),
];

export const forecastValidation = [
  ...coordinatesValidation,
  query('days')
    .optional()
    .isInt({ min: 1, max: 7 })
    .withMessage('days must be an integer between 1 and 7')
    .toInt(),
];

export const historyValidation = [
  ...coordinatesValidation,
  query('startDate')
    .notEmpty()
    .withMessage('startDate is required')
    .isISO8601({ strict: true })
    .withMessage('startDate must be in YYYY-MM-DD format'),
  query('endDate')
    .notEmpty()
    .withMessage('endDate is required')
    .isISO8601({ strict: true })
    .withMessage('endDate must be in YYYY-MM-DD format')
    .custom((endDate, { req }) => {
      const start = new Date(req.query.startDate);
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
      const diffDays = (end - start) / (1000 * 60 * 60 * 24);
      if (diffDays > 366) {
        throw new Error('Historical date range cannot exceed 366 days');
      }
      return true;
    }),
];

export const compareValidation = [
  query('cities')
    .notEmpty()
    .withMessage('cities parameter is required')
    .custom((value, { req }) => {
      let parsed;
      try {
        parsed = typeof value === 'string' ? JSON.parse(value) : value;
      } catch {
        throw new Error('cities must be a valid JSON array');
      }

      if (!Array.isArray(parsed) || parsed.length < 1 || parsed.length > 4) {
        throw new Error('Provide between 1 and 4 cities to compare');
      }

      const normalized = parsed.map((city, idx) => {
        const lat = Number(city?.latitude);
        const lon = Number(city?.longitude);
        if (
          !city ||
          Number.isNaN(lat) ||
          Number.isNaN(lon) ||
          lat < -90 ||
          lat > 90 ||
          lon < -180 ||
          lon > 180
        ) {
          throw new Error(`Invalid coordinates for city at index ${idx}`);
        }
        return {
          name: typeof city.name === 'string' && city.name.trim() ? city.name.trim() : `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
          region: typeof city.region === 'string' ? city.region.trim() : null,
          country: typeof city.country === 'string' ? city.country.trim() : null,
          latitude: lat,
          longitude: lon,
        };
      });

      req.parsedCities = normalized;
      return true;
    }),
];
