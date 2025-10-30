import { Request, Response } from "express";
import { getCurrent, getForecasts } from "../services/weather.service";
import { inspect } from "util";

export default class WeatherController {
  static async getCurrent(req: Request, res: Response) {
    try {
      const { city, country } = req.query;

      // TODO: validate city..might just use middleware tbh
      if (!(typeof city === "string" && typeof country === "string")) {
        return res
          .status(400)
          .json({ success: false, message: "invalid city or country" });
      }

      const result = await getCurrent(city, country);

      if (!result.success) {
        // TODO: handle faulty service scenarios
      }

      res.json(result.currentWeather);
    } catch (error) {
      console.error(error);
      res.json({ message: "bad things happened" }); // TODO: better error handling
    }
  }
  static async getForecast(req: Request, res: Response) {
    try {
      const { city, country } = req.query;

      // TODO: validate city..might just use middleware tbh
      if (!(typeof city === "string" && typeof country === "string")) {
        return res
          .status(400)
          .json({ success: false, message: "invalid city or country" });
      }

      const result = await getForecasts(city, country);

      if (!result.success) {
        // TODO: handle faulty service scenarios
      }

      res.json(result.forecasts);
    } catch (error) {
      console.error(error);
      res.json({ message: "bad things happened" }); // TODO: better error handling
    }
  }
}
