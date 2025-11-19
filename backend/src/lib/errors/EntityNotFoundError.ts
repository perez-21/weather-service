import CustomError from "./CustomError";
import { ErrorCode } from "../../shared/types";
import { ErrorCodes, HttpStatuses } from "../../shared/constants";
export default class EntityNotFoundError extends CustomError<ErrorCode> {
  constructor({message,}: {message: string;}) {
    super({message, statusCode: HttpStatuses.NOT_FOUND, code: ErrorCodes.ERR_NF})
  }
}