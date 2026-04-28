'use client';
import { useMemo, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { downloadCsv } from '@/lib/export';

const filters = ['all', 'unclassified', 'low', 'tax', 'loan', 'microfinance', 'foreign'] as const;

export default function ReviewPage() {
  const { locked, transactions, setTransactions, saveAnalysis, uploadedText } = useApp();
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  if (locked) return <section className="card">Unlock with PIN first.</section>;

  const rows = useMemo(() => transactions.filter((t) => {
    if (filter === 'all') return true;
    if (filter === 'unclassified') return t.category === 'Unclassified';
    if (filter === 'low') return t.lowConfidence;
    if (filter === 'tax') return t.category === 'Tax';
    if (filter === 'loan') return t.category === 'Loan';
    if (filter === 'microfinance') return t.category === 'Microfinance';
    if (filter === 'foreign') return t.category === 'Foreign Payment' || t.subcategory === 'RTGS';
    return true;
  }), [transactions, filter]);

  return <section className="card space-y-3 overflow-x-auto">
    <h2 className="text-lg font-semibold">Review Transactions</h2>
    <div className="flex gap-2 flex-wrap">{filters.map((f) => <button key={f} onClick={() => setFilter(f)} className="px-2 py-1 rounded border text-xs">{f}</button>)}</div>
    <table className="w-full text-xs">
      <thead><tr><th>Date</th><th>Narration</th><th>Debit</th><th>Credit</th><th>Balance</th><th>Category</th><th>Subcategory</th><th>Conf.</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id} className={r.lowConfidence ? 'bg-yellow-50' : ''}>
        <td>{r.date}</td><td>{r.narration}</td><td>{r.debit}</td><td>{r.credit}</td><td>{r.balance}</td>
        <td><input value={r.category} className="border w-24" onChange={(e) => setTransactions(transactions.map((t) => t.id === r.id ? { ...t, category: e.target.value as never } : t))} /></td>
        <td><input value={r.subcategory} className="border w-32" onChange={(e) => setTransactions(transactions.map((t) => t.id === r.id ? { ...t, subcategory: e.target.value } : t))} /></td>
        <td>{Math.round(r.confidence * 100)}%</td>
      </tr>)}</tbody>
    </table>
    <div className="flex gap-2">
      <button className="rounded bg-brand-700 px-3 py-2 text-white" onClick={() => saveAnalysis({ uploadedText, transactions })}>Save reviewed transactions</button>
      <button className="rounded border px-3 py-2" onClick={() => downloadCsv('reviewed-transactions.csv', ['date','narration','debit','credit','balance','category','subcategory','confidence'], transactions.map(t => [t.date,t.narration,t.debit,t.credit,t.balance,t.category,t.subcategory,t.confidence]))}>Export reviewed CSV</button>
    </div>
  </section>;
}
