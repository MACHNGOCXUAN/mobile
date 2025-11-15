import { Transaction } from "@/types/tranction";
import { SQLiteDatabase } from "expo-sqlite";

export const initTable = async (db: SQLiteDatabase) => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      type TEXT NOT NULL,
      isDelete INTEGER DEFAULT 0
    );
  `);
};

export const create = async (db: SQLiteDatabase, data: Transaction) => {
  await db.runAsync(
    `INSERT INTO transactions (title, amount, type) values(?, ?, ?)`,
    [data.title, data.amount, data.type]
  );
};

export const getAllTracsaction = async (
  db: SQLiteDatabase,
  isDelete: number
) => {
  return await db.getAllAsync<Transaction>(
    `
    SELECT * FROM transactions where isDelete = ?
  `,
    [isDelete]
  );
};

export const getTransactionById = async (db: SQLiteDatabase, id: number) => {
  await db.getFirstAsync(
    `
    SELECT * FROM tracsactions WHERE id = ?
  `,
    [id]
  );
};

// update
export const updateTransaction = async (
  db: SQLiteDatabase,
  data: Transaction
) => {
  await db.runAsync(
    `
    UPDATE tracsactions set title = ?, amount = ?, type = ? WHERE id = ?
  `,
    [data.title, data.amount, data.type, data.id]
  );
};

// delete soft
export const deleteTransaction = async (db: SQLiteDatabase, id: number) => {
  await db.runAsync(
    `
    UPDATE tracsactions set isDelete = 1 where id = ?
  `,
    [id]
  );
};
