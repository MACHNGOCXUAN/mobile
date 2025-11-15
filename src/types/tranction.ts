export type Transaction = {
  id?: number;
  title?: string;
  amount?: number;
  createAt?: Date;
  type?: "Income" | "Expense";
  isDelete?: boolean;
}