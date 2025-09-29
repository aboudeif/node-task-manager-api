import { BaseException } from ".";
import { ErrorCode, ErrorMessage, ErrorStatusCode } from "../common";

export class TechnicalException extends BaseException {
  constructor(errorCode: ErrorCode = ErrorCode.TECHNICAL_ERROR, details?: any) {
    super(ErrorMessage[errorCode], ErrorStatusCode[errorCode], details);
  }
}