import { query } from '../../infrastructure/database.js';

export const createUser = async (username, email, hashedPassword) => {
  const text = `
    INSERT INTO users (username, email, password)
    VALUES ($1, $2, $3)
    RETURNING id, username, email, created_at
  `;
  const values = [username, email, hashedPassword];
  const { rows } = await query(text, values);
  return rows[0];
};

export const findUserByEmail = async (email) => {
  const text = 'SELECT * FROM users WHERE email = $1';
  const { rows } = await query(text, [email]);
  return rows[0];
};
