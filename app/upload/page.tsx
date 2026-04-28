'use client';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { parseStatement } from '@/lib/parser';
import { samples } from '@/lib/sampleData';

export default function UploadPage() {
  const { locked, saveAnalysis } = useApp();
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('statement.txt');
  const [status, setStatus] = useState('');

  if (locked) return <section className="card">Unlock with PIN first.</section>;

  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-semibold">Upload Statement</h2>
      <div className="flex flex-wrap gap-2">
        {Object.entries(samples).map(([k, v]) => <button key={k} className="text-xs px-2 py-1 rounded border" onClick={() => { setText(v); setFileName(k.includes('Generic') ? 'sample.csv' : 'sample.txt'); }}>{k} sample</button>)}
      </div>
      <input type="file" onChange={async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        setFileName(f.name);
        setText(await f.text());
      }} />
      <textarea className="w-full h-56 border rounded p-2" placeholder="Paste statement text" value={text} onChange={(e) => setText(e.target.value)} />
      <button className="rounded bg-brand-700 px-4 py-2 text-white" onClick={async () => {
        const tx = parseStatement(text, fileName);
        await saveAnalysis({ uploadedText: text, transactions: tx });
        setStatus(`Parsed ${tx.length} transactions locally.`);
      }}>Parse & Save</button>
      <p className="text-sm">{status}</p>
    </section>
  );
}
