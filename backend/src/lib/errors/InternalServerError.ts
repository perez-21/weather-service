import CustomError from "./CustomError";

type InternalServerErrorCode = "ERR_UNK";
export default class InternalServerError extends CustomError<InternalServerErrorCode> {
  constructor(message?: string) {
    
    super({message: message || "Something went wrong", statusCode: 500, code: "ERR_UNK"});
  }
}