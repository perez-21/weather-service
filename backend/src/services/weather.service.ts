import { CurrentWeather, Forecasts, Condition } from "../shared/types"
import WeatherRepository from "../repositories/weather.repository";

export async function getCurrent(city: string, country: string) {
  try {
    const result = await WeatherRepository.getCurrent(city, country)

    // TODO: proper error message
    if (!result.success) {
      return {success: false, message: "Couldn't fetch current weather"}
    }
    return {success: true, message: "good thing happened", currentWeather: result.currentWeather}
  }
  catch (error) {
    console.error(error)
    return {success: false, message: "some bad thing happened"}
  }
}

export async function getForecasts(city: string, country: string) {
  try {

    // TODO: proper error message
    const result = await WeatherRepository.getForecasts(city, country)

    if (!result.success) {
      return {success: false, message: "Couldn't fetch weather forecasts"}
    }

    return {success: true, message: "good thing happened", forecasts: result.forecasts}
  }
  catch (error) {
    console.error(error)
    return {success: false, message: "some bad thing happened"}
  }
}