import { ErrorCode, ErrorStatusCode } from "../common";


export class BaseException extends Error {
  public statusCode: (typeof ErrorStatusCode)[ErrorCode];
  public details?: any;

  constructor(message: string, statusCode: (typeof ErrorStatusCode)[ErrorCode], details?: any) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}