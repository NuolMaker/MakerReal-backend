import * as service from './service.js';
import AppError from '../../shared/errorResponse.js';

export const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return next(new AppError('Please provide username, email and password', 400));
    }
    const user = await service.register(username, email, password);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return next(new AppError('Please provide email and password', 400));
    }
    const result = await service.login(email, password);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
