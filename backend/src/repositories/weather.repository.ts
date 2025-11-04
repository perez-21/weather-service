import prismaClient from "../config/db.config";

export default class WeatherRepository {
  static async getCurrent(cityName: string, country: string) {
    try {

      const city = await prismaClient.city.findUnique({
        where: { name_countryId: { name: cityName, countryId: country } },
      }); 

      if (!city) {
        return { success: false, message: "" }; // TODO: proper error message
      }
      const currentWeather = await prismaClient.currentWeather.findUnique({
        where: { cityId: city.id },
      });

      return { success: true, currentWeather };
    } catch (error) {
      console.error("", error);
      return { success: false }
    }
  }

  static async getForecasts(cityName: string, country: string) {
    try {
      const city = await prismaClient.city.findUnique({
        where: { name_countryId: { name: cityName, countryId: country } },
      });

      if (!city) {
        return {success: false, message: ''} // TODO: proper error message
      }

      const forecasts = await prismaClient.forecast.findMany({
        where: { cityId: city.id },
      });

      return { success: true, forecasts };
    } catch (error) {
      console.error("", error);
      return { success: false }
    }
  }
}
