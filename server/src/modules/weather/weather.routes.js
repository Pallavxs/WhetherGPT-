import { Router } from 'express';
import { validateRequest } from '../../middlewares/validateRequest.js';
import {
  airQuality,
  current,
  forecast,
  history,
  search,
} from './weather.controller.js';
import {
  coordinatesValidation,
  forecastValidation,
  historyValidation,
  searchValidation,
} from './weather.validation.js';

const router = Router();

router.get('/search', searchValidation, validateRequest, search);
router.get('/current', coordinatesValidation, validateRequest, current);
router.get('/forecast', forecastValidation, validateRequest, forecast);
router.get('/history', historyValidation, validateRequest, history);
router.get('/air-quality', coordinatesValidation, validateRequest, airQuality);

export default router;
