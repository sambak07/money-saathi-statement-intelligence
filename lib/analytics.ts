import { Transaction } from './types';

export function summarize(transactions: Transaction[]) {
  const totalCredits = transactions.reduce((a, t) => a + t.credit, 0);
  const totalDebits = transactions.reduce((a, t) => a + t.debit, 0);
  const byCat = (c: string) => transactions.filter((t) => t.category === c).reduce((a, t) => a + (t.debit || t.credit), 0);
  const balances = transactions.map((t) => t.balance).filter((n) => Number.isFinite(n));
  const avgBalance = balances.length ? balances.reduce((a, b) => a + b, 0) / balances.length : 0;
  const low5000 = balances.filter((b) => b < 5000).length;
  const low10000 = balances.filter((b) => b < 10000).length;
  const unclassified = transactions.filter((t) => t.category === 'Unclassified').length;
  const health = Math.max(0, Math.min(100, Math.round(100 - unclassified * 2 - low5000 * 3 + (totalCredits > totalDebits ? 10 : -5))));
  return {
    totalCredits,
    totalDebits,
    income: byCat('Income'),
    expenses: byCat('Expense'),
    loanRepayments: byCat('Loan'),
    investment: byCat('Investment'),
    taxes: byCat('Tax'),
    microfinance: byCat('Microfinance'),
    foreignOrRtgs: transactions.filter((t) => t.category === 'Foreign Payment' || t.subcategory === 'RTGS').reduce((a, t) => a + (t.debit || 0), 0),
    transferReview: transactions.filter((t) => t.category === 'Transfer' && t.lowConfidence).length,
    unclassified,
    lowestBalance: balances.length ? Math.min(...balances) : 0,
    averageBalance: avgBalance,
    highestBalance: balances.length ? Math.max(...balances) : 0,
    low5000,
    low10000,
    health,
    risk: health >= 75 ? 'Low' : health >= 50 ? 'Medium' : 'High'
  };
}
