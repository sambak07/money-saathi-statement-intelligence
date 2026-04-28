import { Category, Transaction } from './types';

const rules: Array<{ terms: string[]; category: Category; subcategory: string; confidence: number }> = [
  { terms: ['SALARY'], category: 'Income', subcategory: 'Salary', confidence: 0.95 },
  { terms: ['OVERTIME'], category: 'Income', subcategory: 'Overtime', confidence: 0.9 },
  { terms: ['BONUS'], category: 'Income', subcategory: 'Bonus', confidence: 0.9 },
  { terms: ['LEAVE ENCA'], category: 'Income', subcategory: 'Leave Encashment', confidence: 0.9 },
  { terms: ['LTC', 'MEDICAL', 'TA PAID', 'SUMPTUARY', 'ENTERTAIN'], category: 'Income', subcategory: 'Allowance', confidence: 0.85 },
  { terms: ['INTEREST'], category: 'Income', subcategory: 'Interest', confidence: 0.8 },
  { terms: ['NQRC', 'QR', 'QR:'], category: 'Expense', subcategory: 'QR Merchant Spending', confidence: 0.9 },
  { terms: ['BTRECHARGE', 'TCRECHARGE', 'RECHARGE'], category: 'Expense', subcategory: 'Mobile Recharge', confidence: 0.9 },
  { terms: ['CASH', 'ATM'], category: 'Expense', subcategory: 'Cash Withdrawal', confidence: 0.8 },
  { terms: ['LOAN ACCOU', 'EMI', 'INSTALMENT', 'INSTALLMENT'], category: 'Loan', subcategory: 'Repayment', confidence: 0.92 },
  { terms: ['TRF TO FD'], category: 'Investment', subcategory: 'Fixed Deposit', confidence: 0.95 },
  { terms: ['TRF TO RD'], category: 'Investment', subcategory: 'Recurring Deposit', confidence: 0.95 },
  { terms: ['TAX', 'PIT', 'BIT', 'CIT', 'TDS', 'WHT', 'CUSTOMS', 'DUTY'], category: 'Tax', subcategory: 'Tax Payment', confidence: 0.9 },
  { terms: ['CHARGE', 'FEE', 'COMMISSION'], category: 'Expense', subcategory: 'Bank Charges', confidence: 0.85 },
  { terms: ['SELF'], category: 'Transfer', subcategory: 'Self Transfer', confidence: 0.85 },
  { terms: ['IMPS-IN'], category: 'Transfer', subcategory: 'Incoming Transfer', confidence: 0.9 },
  { terms: ['IMPS-OUT'], category: 'Transfer', subcategory: 'IMPS Out', confidence: 0.9 },
  { terms: ['P2A'], category: 'Transfer', subcategory: 'P2A', confidence: 0.85 },
  { terms: ['RTGS'], category: 'Transfer', subcategory: 'RTGS', confidence: 0.9 },
  { terms: ['TRF', 'TRANSFER'], category: 'Transfer', subcategory: 'Fund Transfer', confidence: 0.75 },
  { terms: ['REV', 'REVERSAL'], category: 'Adjustment', subcategory: 'Reversal', confidence: 0.8 },
  { terms: ['SWIFT', 'TT', 'LC', 'IMPORT', 'EXPORT', 'USD', 'INR', 'EUR', 'JPY'], category: 'Foreign Payment', subcategory: 'Foreign Payment', confidence: 0.9 },
  { terms: ['RENEW', 'MBPL', 'MICROFINANCE BHUTAN', 'BAOWE', 'TARAYANA', 'BCCL', 'MICROFINANCE'], category: 'Microfinance', subcategory: 'Repayment/Installment', confidence: 0.85 }
];

export function applyCategory(base: Omit<Transaction, 'category' | 'subcategory' | 'confidence' | 'lowConfidence'>): Transaction {
  const text = base.narration.toUpperCase();
  const hit = rules.find((r) => r.terms.some((t) => text.includes(t)));
  const category = hit?.category ?? 'Unclassified';
  const subcategory = hit?.subcategory ?? 'Needs Review';
  const confidence = hit?.confidence ?? 0.35;
  return { ...base, category, subcategory, confidence, lowConfidence: confidence < 0.7 };
}
