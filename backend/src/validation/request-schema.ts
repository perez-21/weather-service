import Joi from "joi";

const weather = {
  city: Joi.string().min(2).max(100).lowercase().required(),
  countryId: Joi.string().length(2).lowercase().required()
}

export const fetchWeatherSchema = Joi.object(weather);