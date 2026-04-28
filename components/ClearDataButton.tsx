'use client';
import { useApp } from '@/context/AppContext';

export function ClearDataButton() {
  const { clearData } = useApp();
  return <button onClick={() => clearData()} className="rounded bg-red-600 px-3 py-2 text-white text-sm">Clear Data</button>;
}
