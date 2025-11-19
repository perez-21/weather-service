import { HttpStatuses, ErrorCodes } from "./constants";

export enum Condition {
  PARTLY_CLOUDY = "Partly Cloudy",
  CLOUDY = "Cloudy",
  SUNNY = "Sunny",
  RAIN = "Rain",
}

export interface CurrentWeather {
  city: string;
  country: string;
  timestamp: string; // should be iso string.. i think
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  conditions: Condition;
  description: string;
  sunrise: string; //iso string ...
  sunset: string;
}

interface Forecast {
  date: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  conditions: Condition;
  description: string;
}
export interface Forecasts {
  city: string;
  country: string;
  forecasts: Forecast[];
}

export type HttpStatus = typeof HttpStatuses[keyof typeof HttpStatuses];

export type ErrorCode = typeof ErrorCodes[keyof typeof ErrorCodes];