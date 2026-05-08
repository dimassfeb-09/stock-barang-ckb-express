import { query } from '../config/db';

export const createTransaction = async (kode_barang: string, nama_barang: string, min_stock: number, created_by: string) => {
  const result = await query(
    'INSERT INTO tbl_transaksi (kode_barang, nama_barang, min_stock, created_by) VALUES ($1, $2, $3, $4) RETURNING *',
    [kode_barang, nama_barang, min_stock, created_by]
  );
  return result.rows[0];
};

export const getTransactions = async (limit: number, offset: number, search?: string) => {
  let sql = `
    SELECT t.*, u.nama_user as creator_name 
    FROM tbl_transaksi t 
    JOIN tbl_user u ON t.created_by = u.kd_user
  `;
  const params: any[] = [];

  if (search) {
    sql += ` WHERE t.nama_barang ILIKE $1 OR t.kode_barang ILIKE $1`;
    params.push(`%${search}%`);
  }

  sql += ` ORDER BY t.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
  params.push(limit, offset);

  const result = await query(sql, params);
  return result.rows;
};

export const getTransactionById = async (id_transaksi: string) => {
  const result = await query(
    'SELECT t.*, u.nama_user as creator_name FROM tbl_transaksi t JOIN tbl_user u ON t.created_by = u.kd_user WHERE t.id_transaksi = $1',
    [id_transaksi]
  );
  return result.rows[0];
};

export const updateTransaction = async (id_transaksi: string, kode_barang: string, nama_barang: string, min_stock: number) => {
  const result = await query(
    'UPDATE tbl_transaksi SET kode_barang = $1, nama_barang = $2, min_stock = $3 WHERE id_transaksi = $4 RETURNING *',
    [kode_barang, nama_barang, min_stock, id_transaksi]
  );
  return result.rows[0];
};

export const deleteTransaction = async (id_transaksi: string) => {
  await query('DELETE FROM tbl_transaksi WHERE id_transaksi = $1', [id_transaksi]);
  return true;
};
