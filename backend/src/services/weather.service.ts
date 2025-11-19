import { CurrentWeather, Forecasts, Condition } from "../shared/types"
import WeatherRepository from "../repositories/weather.repository";
import { CustomError } from "../lib/errors";

export async function getCurrent(city: string, countryId: string) {
  try {
    const result = await WeatherRepository.getCurrent(city, countryId)

    return {success: true, currentWeather: result.currentWeather}
  }
  catch (error) {
    throw error
  }
}

export async function getForecasts(city: string, countryId: string) {
  try {

    const result = await WeatherRepository.getForecasts(city, countryId)

    return {success: true, forecasts: result.forecasts}
  }
  catch (error) {
    throw error
  }
}