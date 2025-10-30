import { CurrentWeather, Forecasts, Condition } from "../shared/types"
import WeatherRepository from "../repositories/weather.repository";

export async function getCurrent(city: string, country: string) {
  // TODO use db/repo layer to fetch city
  try {
    const currentWeather = await WeatherRepository.getCurrent(city, country)

    return {success: true, message: "good thing happened", currentWeather}
  }
  catch (error) {
    console.error(error)
    return {success: false, message: "some bad thing happened"}
  }
}

export async function getForecasts(city: string, country: string) {
  // TODO use db/repo layer to fetch city
  try {

    const forecasts = await WeatherRepository.getForecasts(city, country)

    return {success: true, message: "good thing happened", forecasts}
  }
  catch (error) {
    console.error(error)
    return {success: false, message: "some bad thing happened"}
  }
}