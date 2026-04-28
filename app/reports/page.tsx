'use client';
import { useApp } from '@/context/AppContext';
import { summarize } from '@/lib/analytics';
import { downloadCsv } from '@/lib/export';
import { formatNu } from '@/lib/format';

const sections = [
  'Executive Summary','Personal P&L','Business P&L estimate','OD/CC Conduct Report','Microfinance Loan & Savings Assessment','Loan Repayment Summary','FD/RD/Savings Summary','Tax Payment Summary','RTGS & Foreign Payment Summary','Internal Transfer Register','Red Flag Report','Unclassified Transaction List','Recommendations','Verification Checklist'
];

export default function ReportsPage() {
  const { locked, transactions } = useApp();
  if (locked) return <section className="card">Unlock with PIN first.</section>;
  const s = summarize(transactions);
  const summaryRows = [
    ['Total Credits', s.totalCredits],['Total Debits', s.totalDebits],['Income', s.income],['Expenses', s.expenses],['Loan Repayments', s.loanRepayments],['Tax', s.taxes],['Risk', s.risk]
  ];

  return <section className="card space-y-3 print:bg-white">
    <h2 className="text-lg font-semibold">Reports</h2>
    <button className="rounded border px-3 py-2" onClick={() => window.print()}>Print / Save as PDF</button>
    <button className="rounded border px-3 py-2 ml-2" onClick={() => downloadCsv('summary.csv',['metric','value'], summaryRows)}>Export summary CSV</button>
    {sections.map((sct) => <article key={sct} className="border rounded p-3"><h3 className="font-semibold">{sct}</h3><p className="text-sm">Generated locally. Key metrics: credits {formatNu(s.totalCredits)}, debits {formatNu(s.totalDebits)}, health {s.health}, risk {s.risk}.</p></article>)}
  </section>;
}
