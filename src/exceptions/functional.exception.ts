import { ErrorCode, ErrorMessage, ErrorStatusCode } from "../common";
import { BaseException } from ".";

export class FunctionalException extends BaseException {
  constructor(errorCode: ErrorCode = ErrorCode.FUNCTIONAL_ERROR, details?: any) {
    super(ErrorMessage[errorCode], ErrorStatusCode[errorCode], details);
  }
}
