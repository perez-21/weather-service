import { Request, Response } from "express";
import { getCurrent, getForecasts } from "../services/weather.service";
import { InternalServerError } from "../lib/errors";
import NodeCache from "node-cache";

export default class WeatherController {
  
  static currentWeatherCache = new NodeCache({stdTTL: 60 * 15});
  static weatherForecastCache = new NodeCache({stdTTL: 60 * 60 * 1});
  static value = 'value'

  static async getCurrent(req: Request, res: Response) {
    const { city, countryId } = req.query;

    if (!(typeof city === "string" && typeof countryId === "string")) {
      return res
        .status(400)
        .json({ success: false, message: "invalid city or countryId" });
    }

    const cacheKey = `${city}_${countryId}`;
    const cachedValue = WeatherController.currentWeatherCache.get(cacheKey);

    if (cachedValue) {
      return res.json(cachedValue);
    }

    const result = await getCurrent(city, countryId);

    if (!result.success) {
      throw new InternalServerError(
        "A problem was encountered while fetching Current Weather"
      );
    }

    WeatherController.currentWeatherCache.set(cacheKey, result.currentWeather);

    res.json(result.currentWeather);
  }
  static async getForecast(req: Request, res: Response) {
    const { city, countryId } = req.query;

    if (!(typeof city === "string" && typeof countryId === "string")) {
      return res
        .status(400)
        .json({ success: false, message: "invalid city or countryId" });
    }

    const cacheKey = `${city}_${countryId}`;
    const cachedValue = WeatherController.weatherForecastCache.get(cacheKey);

    if (cachedValue) {
      return res.json(cachedValue);
    }

    const result = await getForecasts(city, countryId);

    if (!result.success) {
      throw new InternalServerError(
        "A problem was encountered while fetching Current Weather"
      );
    }

    WeatherController.weatherForecastCache.set(cacheKey, result.forecasts);

    res.json(result.forecasts);
  }
}
