import { NextFunction, Request, Response } from "express";
import ENV from "../config/env.config";
import { getErrorMessage } from "../lib/utils";
import { CustomError } from "../lib/errors";
import RequestValidationError from "../lib/errors/RequestValidationError";

export default function errorHandler(
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction
) {
  if (response.headersSent || ENV.APP_DEBUG === "true") {
    next(error);
    return;
  }

  console.error(error); // TODO: remove

  if (error instanceof CustomError) {
    if (error instanceof RequestValidationError) {
      response.status(error.statusCode).json({
        error: {
          message: error.message,
          errors: error.errors,
          code: error.code,
        },
      });
      return;
    }
    response.status(error.statusCode).json({
      error: {
        message: error.message,
        code: error.code,
      },
    });
    return;
  }

  response.status(500).json({
    error: {
      message:
        getErrorMessage(error) ||
        "An error occured. Please view logs for more details",
    },
  });
}
