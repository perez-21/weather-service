import { Router } from 'express';
import WeatherController from '../controllers/weather.controller';

const router = Router();

// User routes
router.get('/current', WeatherController.getCurrent);
router.get('/forecast', WeatherController.getForecast);

export default router;