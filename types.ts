
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Currency {
  USD = 'USD',
  COP = 'COP'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
  sourceIncomeId?: string; // Link expense to a specific income fund
}

export interface Settings {
  currency: Currency;
  useCommaAsDecimal: boolean;
}

export interface FinanceState {
  transactions: Transaction[];
  settings: Settings;
}
