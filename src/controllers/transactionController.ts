import { type Response } from 'express';
import * as transactionService from '../services/transactionService';
import { type AuthRequest } from '../middleware/auth';

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const { kode_barang, nama_barang, min_stock } = req.body;
    if (!kode_barang || !nama_barang || min_stock === undefined) {
      return res.status(400).json({ status: false, message: 'Missing required fields' });
    }

    const transaction = await transactionService.addTransaction(
      kode_barang,
      nama_barang,
      min_stock,
      req.user!.kd_user,
      req.user!.email
    );

    res.status(201).json({
      status: true,
      message: 'Berhasil tambah barang',
      data: transaction
    });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const transactions = await transactionService.listTransactions(page, limit, search);
    res.status(200).json({ status: true, data: transactions });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};

export const getOne = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    const transaction = await transactionService.getDetails(id);
    if (!transaction) {
      return res.status(404).json({ status: false, message: 'Transaction not found' });
    }
    res.status(200).json({ status: true, data: transaction });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    const { kode_barang, nama_barang, min_stock } = req.body;
    const transaction = await transactionService.updateInfo(id, kode_barang, nama_barang, min_stock);
    res.status(200).json({ status: true, data: transaction });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};

export const remove = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    await transactionService.removeTransaction(id);
    res.status(200).json({ status: true, message: 'Transaction deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
};