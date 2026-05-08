import { type Request, type Response } from 'express';
import * as userService from '../services/userService';
import { type AuthRequest } from '../middleware/auth';

export const register = async (req: Request, res: Response) => {
  try {
    const { nama_user, email, password } = req.body;
    if (!nama_user || !email || !password) {
      return res.status(400).json({ status: false, message: 'Missing required fields' });
    }
    const user = await userService.registerUser(nama_user, email, password);
    res.status(201).json({ status: true, data: user });
  } catch (error: any) {
    res.status(400).json({ status: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: false, message: 'Missing required fields' });
    }
    const data = await userService.loginUser(email, password);
    res.status(200).json({ status: true, data });
  } catch (error: any) {
    res.status(401).json({ status: false, message: error.message });
  }
};

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await userService.getUserById(req.user!.kd_user);
    res.status(200).json({ status: true, data: user });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};

export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json({ status: true, data: users });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const { nama_user, email } = req.body;
    const user = await userService.updateUserInfo(req.user!.kd_user, nama_user, email);
    res.status(200).json({ status: true, data: user });
  } catch (error: any) {
    res.status(400).json({ status: false, message: error.message });
  }
};

export const remove = async (req: AuthRequest, res: Response) => {
  try {
    await userService.removeUser(req.user!.kd_user);
    res.status(200).json({ status: true, message: 'User deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};
