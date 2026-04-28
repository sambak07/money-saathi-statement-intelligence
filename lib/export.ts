import { Transaction } from './types';

export function downloadCsv(name: string, headers: string[], rows: Array<Array<string | number>>) {
  const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportTransactions(transactions: Transaction[]) {
  downloadCsv('reviewed-transactions.csv', ['date', 'narration', 'debit', 'credit', 'balance', 'category', 'subcategory', 'confidence'],
    transactions.map((t) => [t.date, t.narration, t.debit, t.credit, t.balance, t.category, t.subcategory, t.confidence]));
}
