export type Direction = 'debit' | 'credit';

export type Category =
  | 'Income'
  | 'Expense'
  | 'Loan'
  | 'Investment'
  | 'Tax'
  | 'Transfer'
  | 'Adjustment'
  | 'Foreign Payment'
  | 'Microfinance'
  | 'Unclassified';

export interface Transaction {
  id: string;
  date: string;
  narration: string;
  debit: number;
  credit: number;
  balance: number;
  direction: Direction;
  category: Category;
  subcategory: string;
  confidence: number;
  lowConfidence: boolean;
  institution: string;
  accountType: string;
}

export interface AnalysisState {
  uploadedText: string;
  transactions: Transaction[];
  reviewedAt?: string;
}
