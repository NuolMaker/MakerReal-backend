import jwt from 'jsonwebtoken';
import { config } from '../../config/config.js';
import { errorResponse } from '../errorResponse.js';

export const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return errorResponse(res, 'You are not logged in! Please log in to get access.', 401);
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (error) {
    return errorResponse(res, 'Invalid token. Please log in again.', 401);
  }
};
