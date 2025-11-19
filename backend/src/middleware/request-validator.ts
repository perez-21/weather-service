import { Request, Response, NextFunction } from "express";
import Joi, { ObjectSchema } from "joi";
import RequestValidationError from "../lib/errors/RequestValidationError";
import { InternalServerError } from "../lib/errors";

export default function validateRequest(schema: ObjectSchema) {
  return async function validator(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = await schema.validateAsync(req.query, {
        abortEarly: false,
      });
      for (let key in Object.keys(req.query))
        req.query[key] = validated[key];
    }
    catch(error) {
      if (Joi.isError(error)) {
        throw new RequestValidationError(error)
      }

      throw new InternalServerError("Could not validate");
    }
    next();
  }
}