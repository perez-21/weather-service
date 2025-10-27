import { Request, Response } from "express";
import { getCurrent, getForecast } from "../services/weather.service";

export default class WeatherController {
  static async getCurrent(req: Request, res: Response) {
    try {
      const { city } = req.params;
      
      // TODO: validate city..might just use middleware tbh
      const result = await getCurrent(city);

      if (!result.success) {
        // TODO: handle faulty service scenarios
      }

      res.json(result.currentWeather);
    }
    catch (error) {
      console.error(error);
      res.json({message: "bad things happened"}); // TODO: better error handling
    }
  }
  static async getForecast(req: Request, res: Response) {
    try {
      const { city } = req.params;
      
      // TODO: validate city..might just use middleware tbh
      const result = await getForecast(city);

      if (!result.success) {
        // TODO: handle faulty service scenarios
      }

      res.json(result.forecasts);
    }
    catch (error) {
      console.error(error);
      res.json({message: "bad things happened"}); // TODO: better error handling
    }
  }
}
