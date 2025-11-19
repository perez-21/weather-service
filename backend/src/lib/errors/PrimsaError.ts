import { Prisma } from "@prisma/client";
import { ErrorCode, HttpStatus } from "../../shared/types";
import { ErrorCodes, HttpStatuses } from "../../shared/constants";
import CustomError from "./CustomError";

interface PrismaClientErrorCodeMap {
  [key: string]: {
    message: string;
    statusCode: HttpStatus;
    code: ErrorCode;
  }
}
let prismaClientKnownRequestErrorCodeMap: PrismaClientErrorCodeMap = {
  ["P2000"]: {
    message: "The provided value for a certain field is too long for its type",
    statusCode: HttpStatuses.PAYLOAD_TOO_LARGE,
    code: ErrorCodes.ERR_INVALID,
  },
  ["P2001"]: {
    message: "Record not found",
    statusCode: HttpStatuses.NOT_FOUND,
    code: ErrorCodes.ERR_NF,
  },
  ["P2002"]: {
    message: "Constraint violation",
    statusCode: HttpStatuses.BAD_REQUEST,
    code: ErrorCodes.ERR_INVALID,
  },
  ["P2003"]: {
    message: "Constraint violation",
    statusCode: HttpStatuses.BAD_REQUEST,
    code: ErrorCodes.ERR_INVALID,
  },
  ["P2004"]: {
    message: "Constraint violation",
    statusCode: HttpStatuses.BAD_REQUEST,
    code: ErrorCodes.ERR_INVALID,
  },
  ["P2005"]: {
    message: "Invalid Field",
    statusCode: HttpStatuses.BAD_REQUEST,
    code: ErrorCodes.ERR_INVALID,
  },
  ["P2006"]: {
    message: "Invalid Field",
    statusCode: HttpStatuses.BAD_REQUEST,
    code: ErrorCodes.ERR_INVALID,
  },
  ["P2007"]: {
    message: "Invalid Field",
    statusCode: HttpStatuses.BAD_REQUEST,
    code: ErrorCodes.ERR_INVALID,
  },
};

export default class PrismaError extends CustomError<ErrorCode> {
  constructor(error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      
      let message: string;
      let statusCode: number;
      let code: string; 

      const errorDef = prismaClientKnownRequestErrorCodeMap[error.code]

      if (!errorDef) {
        message = "Something went wrong";
        statusCode = HttpStatuses.INTERNAL_SERVER_ERROR;
        code = ErrorCodes.ERR_UNK;
      } else {
        message = errorDef.message;
        statusCode = errorDef.statusCode;
        code = errorDef.code;
      }

      super({message, statusCode, code})

    }
  }
}