import { Router } from 'express';
import WeatherController from '../controllers/weather.controller';
import validateRequest from '../middleware/request-validator';
import { fetchWeatherSchema } from '../validation/request-schema';

const router = Router();

// User routes
router.get('/current', validateRequest(fetchWeatherSchema), WeatherController.getCurrent);
router.get('/forecast', validateRequest(fetchWeatherSchema), WeatherController.getForecast);

export default router;