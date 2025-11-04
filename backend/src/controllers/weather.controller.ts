import { Request, Response } from "express";
import { getCurrent, getForecasts } from "../services/weather.service";
import { InternalServerError } from "../lib/errors";

export default class WeatherController {
  static async getCurrent(req: Request, res: Response) {
    const { city, country } = req.query;

    // TODO: validate city and country
    if (!(typeof city === "string" && typeof country === "string")) {
      return res
        .status(400)
        .json({ success: false, message: "invalid city or country" });
    }

    const result = await getCurrent(city, country);

    if (!result.success) {
      throw new InternalServerError(
        "A problem was encountered while fetching Current Weather"
      );
    }

    res.json(result.currentWeather);
  }
  static async getForecast(req: Request, res: Response) {
    const { city, country } = req.query;

    // TODO: validate city and country
    if (!(typeof city === "string" && typeof country === "string")) {
      return res
        .status(400)
        .json({ success: false, message: "invalid city or country" });
    }

    const result = await getForecasts(city, country);

    if (!result.success) {
      throw new InternalServerError(
        "A problem was encountered while fetching Current Weather"
      );
    }

    res.json(result.forecasts);
  }
}
