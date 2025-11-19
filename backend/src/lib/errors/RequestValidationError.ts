import Joi from "joi";
import CustomError from "./CustomError";
import { ErrorCode, HttpStatus } from "../../shared/types";
import { ErrorCodes, HttpStatuses } from "../../shared/constants";

type JoiErrorDetail = { message: string; }

export default class RequestValidationError extends CustomError<ErrorCode> {

  errors?: JoiErrorDetail[];

  constructor(error: unknown) {
    let message: string;
    let statusCode: HttpStatus;
    let code: ErrorCode;
    let errors: JoiErrorDetail[] | null = null;

    if (Joi.isError(error)) {
      message = "Validation error";
      statusCode = HttpStatuses.UNPROCESSABLE_ENTITY;
      code = ErrorCodes.ERR_INVALID;
      errors = error.details.map((detail) => {
        return {
          message: detail.message.replaceAll("\"", "'"),
        }
      });
    }
    else {
      message = "Something went wrong";
      statusCode = HttpStatuses.INTERNAL_SERVER_ERROR;
      code = ErrorCodes.ERR_UNK;
    }
    super({message, statusCode, code})
    if (errors) {
      this.errors = errors;
    }
  }
}