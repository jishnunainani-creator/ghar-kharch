export interface Expense {
  id: string;
  amount: number;
  category: string;
  note?: string;
  expenseDate: string;
}