'use client';
import { useApp } from '@/context/AppContext';
import { summarize } from '@/lib/analytics';
import { formatNu } from '@/lib/format';

export default function DashboardPage() {
  const { locked, transactions } = useApp();
  if (locked) return <section className="card">Unlock with PIN first.</section>;
  const s = summarize(transactions);
  const items: Array<[string, string | number]> = [
    ['Total credits', formatNu(s.totalCredits)], ['Total debits', formatNu(s.totalDebits)], ['Income detected', formatNu(s.income)],
    ['Expenses detected', formatNu(s.expenses)], ['Loan repayments', formatNu(s.loanRepayments)], ['FD/RD/savings movement', formatNu(s.investment)],
    ['Tax payments', formatNu(s.taxes)], ['Microfinance repayments', formatNu(s.microfinance)], ['Foreign/RTGS payments', formatNu(s.foreignOrRtgs)],
    ['Transfers needing review', s.transferReview], ['Unclassified items', s.unclassified], ['Lowest balance', formatNu(s.lowestBalance)],
    ['Average balance', formatNu(s.averageBalance)], ['Highest balance', formatNu(s.highestBalance)], ['Low balance < Nu.5,000', s.low5000], ['Low balance < Nu.10,000', s.low10000],
    ['Financial health score', s.health], ['Risk level', s.risk]
  ];
  return <section className="card"><h2 className="text-lg font-semibold mb-3">Dashboard</h2><div className="grid md:grid-cols-3 gap-3">{items.map(([k,v]) => <div key={k} className="border rounded p-3 bg-white"><div className="text-xs text-slate-500">{k}</div><div className="font-semibold">{v}</div></div>)}</div></section>;
}
