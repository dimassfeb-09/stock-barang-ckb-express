import * as transactionRepository from '../repositories/transactionRepository';
import { sendTransactionEmail } from '../utils/email';
import type { Email } from '../types/emailBody';
import { findUserById } from '../repositories/userRepository';

export const addTransaction = async (kode_barang: string, nama_barang: string, min_stock: number, created_by: string, user_email: string) => {
  const transaction = await transactionRepository.createTransaction(kode_barang, nama_barang, min_stock, created_by);

  const getUser = await findUserById(transaction.created_by)

  const bodyEmail: Email = {
    to: user_email,
    kodeBarang: kode_barang,
    namaBarang: nama_barang,
    createdBy: getUser.nama_user,
    createdAt: transaction.created_at.toISOString(),
  }

  sendTransactionEmail(bodyEmail).catch(err => console.error('Delayed Email Error:', err));

  return transaction;
};

export const listTransactions = async (page: number = 1, limit: number = 10, search?: string) => {
  const offset = (page - 1) * limit;
  return await transactionRepository.getTransactions(limit, offset, search);
};

export const getDetails = async (id: string) => {
  return await transactionRepository.getTransactionById(id);
};

export const updateInfo = async (id: string, kode_barang: string, nama_barang: string, min_stock: number) => {
  return await transactionRepository.updateTransaction(id, kode_barang, nama_barang, min_stock);
};

export const removeTransaction = async (id: string) => {
  return await transactionRepository.deleteTransaction(id);
};
