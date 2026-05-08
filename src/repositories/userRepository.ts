import { query } from '../config/db';

export const findUserByEmail = async (email: string) => {
  const result = await query('SELECT * FROM tbl_user WHERE email = $1', [email]);
  return result.rows[0];
};

export const findUserById = async (kd_user: string) => {
  const result = await query('SELECT kd_user, nama_user, email, created_at FROM tbl_user WHERE kd_user = $1', [kd_user]);
  return result.rows[0];
};

export const createUser = async (nama_user: string, email: string, passwordHash: string) => {
  const result = await query(
    'INSERT INTO tbl_user (nama_user, email, password) VALUES ($1, $2, $3) RETURNING kd_user, nama_user, email, created_at',
    [nama_user, email, passwordHash]
  );
  return result.rows[0];
};

export const getAllUsers = async () => {
  const result = await query('SELECT kd_user, nama_user, email, created_at FROM tbl_user');
  return result.rows;
};

export const updateUser = async (kd_user: string, nama_user: string, email: string) => {
  const result = await query(
    'UPDATE tbl_user SET nama_user = $1, email = $2 WHERE kd_user = $3 RETURNING kd_user, nama_user, email, created_at',
    [nama_user, email, kd_user]
  );
  return result.rows[0];
};

export const deleteUser = async (kd_user: string) => {
  await query('DELETE FROM tbl_user WHERE kd_user = $1', [kd_user]);
  return true;
};
