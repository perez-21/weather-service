import { Prisma } from "@prisma/client";
import prismaClient from "../config/db.config";
import { EntityNotFoundError, InternalServerError } from "../lib/errors";
import PrismaError from "../lib/errors/PrimsaError";

export default class WeatherRepository {
  static async getCurrent(cityName: string, countryId: string) {
    try {
      const city = await prismaClient.city.findUnique({
        where: { name_countryId: { name: cityName, countryId } },
      });

      if (!city) {
        throw new EntityNotFoundError({
          message: "Could not find current weather",
        });
      }
      const currentWeather = await prismaClient.currentWeather.findUnique({
        where: { cityId: city.id },
      });

      return { success: true, currentWeather };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError ||
        error instanceof Prisma.PrismaClientUnknownRequestError ||
        error instanceof Prisma.PrismaClientInitializationError ||
        error instanceof Prisma.PrismaClientValidationError ||
        error instanceof Prisma.PrismaClientRustPanicError
      ) {
        throw new PrismaError(error);
      }
      throw new InternalServerError("Encountered a problem fetching current weather");
    }
  }

  static async getForecasts(cityName: string, countryId: string) {
    try {
      const city = await prismaClient.city.findUnique({
        where: { name_countryId: { name: cityName, countryId } },
      });

      if (!city) {
        throw new EntityNotFoundError({
          message: "Could not find current weather",
        });
      }

      const forecasts = await prismaClient.forecast.findMany({
        where: { cityId: city.id },
      });

      return { success: true, forecasts };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError ||
        error instanceof Prisma.PrismaClientUnknownRequestError ||
        error instanceof Prisma.PrismaClientInitializationError ||
        error instanceof Prisma.PrismaClientValidationError ||
        error instanceof Prisma.PrismaClientRustPanicError
      ) {
        throw new PrismaError(error);
      }
      throw new InternalServerError("Encountered a problem fetching current weather");
    }
  }
}
