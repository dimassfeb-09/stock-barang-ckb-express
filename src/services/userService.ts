import bcrypt from 'bcrypt';
import * as userRepository from '../repositories/userRepository';
import { generateToken } from '../utils/jwt';

export const registerUser = async (nama_user: string, email: string, password_raw: string) => {
  const existingUser = await userRepository.findUserByEmail(email);
  if (existingUser) {
    throw new Error('User with this email already exists');
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password_raw, salt);

  return await userRepository.createUser(nama_user, email, passwordHash);
};

export const loginUser = async (email: string, password_raw: string) => {
  const user = await userRepository.findUserByEmail(email);
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password_raw, user.password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken({ kd_user: user.kd_user, email: user.email });
  
  const { password, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token };
};

export const getUserById = async (kd_user: string) => {
  return await userRepository.findUserById(kd_user);
};

export const getAllUsers = async () => {
  return await userRepository.getAllUsers();
};

export const updateUserInfo = async (kd_user: string, nama_user: string, email: string) => {
  return await userRepository.updateUser(kd_user, nama_user, email);
};

export const removeUser = async (kd_user: string) => {
  return await userRepository.deleteUser(kd_user);
};
