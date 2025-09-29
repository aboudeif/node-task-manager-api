export enum ErrorCode {
  TECHNICAL_ERROR = 1,
  FUNCTIONAL_ERROR = 2,
  USER_ALREADY_EXISTS = 3,
  INVALID_CREDENTIALS = 4,
  USER_NOT_FOUND = 5,
  JWT_SECRET_NOT_DEFINED = 6,
  INVALID_OLD_PASSWORD = 7,
  TASK_NOT_FOUND = 8,
};

export const ErrorStatusCode: { [key in ErrorCode]: number } = {
  [ErrorCode.TECHNICAL_ERROR]: 500,
  [ErrorCode.FUNCTIONAL_ERROR]: 400,
  [ErrorCode.USER_ALREADY_EXISTS]: 400,
  [ErrorCode.INVALID_CREDENTIALS]: 401,
  [ErrorCode.USER_NOT_FOUND]: 404,
  [ErrorCode.JWT_SECRET_NOT_DEFINED]: 500,
  [ErrorCode.INVALID_OLD_PASSWORD]: 400,
  [ErrorCode.TASK_NOT_FOUND]: 404,
};

export const ErrorMessage: { [key in ErrorCode]: string } = {
  [ErrorCode.TECHNICAL_ERROR]: "A technical error occurred",
  [ErrorCode.FUNCTIONAL_ERROR]: "A functional error occurred",
  [ErrorCode.USER_ALREADY_EXISTS]: "User already exists",
  [ErrorCode.INVALID_CREDENTIALS]: "Invalid credentials",
  [ErrorCode.USER_NOT_FOUND]: "User not found",
  [ErrorCode.JWT_SECRET_NOT_DEFINED]: "JWT secret is not defined",
  [ErrorCode.INVALID_OLD_PASSWORD]: "Invalid old password",
  [ErrorCode.TASK_NOT_FOUND]: "Task not found",
};