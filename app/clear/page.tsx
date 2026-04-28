'use client';
import { useApp } from '@/context/AppContext';

export default function ClearPage() {
  const { clearData } = useApp();
  return <section className="card space-y-3"><h2 className="text-lg font-semibold">Clear Data</h2><p className="text-sm">Deletes uploaded text, parsed transactions, reports cache, IndexedDB records, and session/local storage for this app session.</p><button onClick={() => clearData()} className="rounded bg-red-600 text-white px-4 py-2">Clear everything now</button></section>;
}
