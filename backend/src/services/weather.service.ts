import { CurrentWeather, Forecasts, Condition } from "../shared/types"

export async function getCurrent(city: string) {
  // TODO use db/repo layer to fetch city
  try {
    const currentWeather: CurrentWeather = {
      city: "Manchester",
      country: "England",
      timestamp: "2025-03-21T14:30:00",
      temperature: 12.5,
      humidity: 65,
      windSpeed: 5.2,
      windDirection: 180,
      pressure: 1012,
      conditions: Condition.CLOUDY,
      description: "scattered clouds",
      sunrise: "2025-03-21T06:12:00",
      sunset: "2025-03-21T18:34:00"
    }
    return {success: true, message: "good thing happened", currentWeather}
  }
  catch (error) {
    console.error(error)
    return {success: false, message: "some bad thing happened"}
  }
}

export async function getForecast(city: string) {
  // TODO use db/repo layer to fetch city
  try {

    const forecasts: Forecasts = {
      city: "Manchester",
      country: "England",
      forecasts: [
        {
          date: "2025-03-22T12:00:00",
          temperature: 14.2,
          humidity: 60,
          windSpeed: 4.8,
          conditions: Condition.SUNNY,
          description: "clear sky",
        },
        {
          date: "2025-03-23T12:00:00",
          temperature: 15.7,
          humidity: 50,
          windSpeed: 3.9,
          conditions: Condition.PARTLY_CLOUDY,
          description: "few clouds",
        },
        {
          date: "2025-03-24T12:00:00",
          temperature: 13.1,
          humidity: 72,
          windSpeed: 6.2,
          conditions: Condition.RAIN,
          description: "light rain",
        },
      ],
    }
    return {success: true, message: "good thing happened", forecasts}
  }
  catch (error) {
    console.error(error)
    return {success: false, message: "some bad thing happened"}
  }
}