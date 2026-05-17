import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as repository from './repository.js';
import { config } from '../../config/config.js';
import AppError from '../../shared/errorResponse.js';

export const register = async (username, email, password) => {
  const existingUser = await repository.findUserByEmail(email);
  if (existingUser) {
    throw new AppError('Email already exists', 400);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await repository.createUser(username, email, hashedPassword);
  return user;
};

export const login = async (email, password) => {
  const user = await repository.findUserByEmail(email);
  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError('Invalid credentials', 401);
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    config.jwtSecret,
    { expiresIn: '1h' }
  );

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email
    },
    token
  };
};
