import CustomError from "./CustomError";
import { ErrorCode } from "../../shared/types";
import { ErrorCodes, HttpStatuses } from "../../shared/constants";
export default class InternalServerError extends CustomError<ErrorCode> {
  constructor(message?: string) {
    
    super({message: message || "Something went wrong", statusCode: HttpStatuses.INTERNAL_SERVER_ERROR, code: ErrorCodes.ERR_UNK});
  }
}