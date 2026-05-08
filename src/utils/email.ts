import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import type { Email } from '../types/emailBody';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendTransactionEmail = async (email: Email) => {
  const mailOptions = {
    from: `"Stock Barang System" <${process.env.SMTP_USER}>`,
    to: email.to,
    subject: `Notifikasi Penambahan Barang #${email.kodeBarang}`,
    text: `Barang berhasil ditambahkan pada sistem Stock Barang - ${email.namaBarang} \n\n
    Nama Barang: ${email.namaBarang}\n
    Kode Barang: ${email.kodeBarang}\n
    User: ${email.createdBy}\n
    Tanggal Penambahan: ${email.createdAt}\n\n
    Mohon cek kembali pada sistem Stock Barang untuk memastikan barang telah ditambahkan dengan benar.`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: %s', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};
