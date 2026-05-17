import { errorResponse } from '../errorResponse.js';

export const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack,
    });
  } else {
    if (err.isOperational) {
      errorResponse(res, err.message, err.statusCode);
    } else {
      console.error('ERROR 💥', err);
      errorResponse(res, 'Something very wrong!', 500);
    }
  }
};
