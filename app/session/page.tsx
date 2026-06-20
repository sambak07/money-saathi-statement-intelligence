'use client';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function SessionPage() {
  const { setOrUnlockPin } = useApp();
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');
  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-semibold">Start PIN Session</h2>
      <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} className="border rounded px-3 py-2" placeholder="Enter 6-digit PIN" />
      <button className="rounded bg-brand-700 px-4 py-2 text-white" onClick={async () => setMsg((await setOrUnlockPin(pin)).message)}>Start / Unlock</button>
      <p className="text-sm">{msg}</p>
    </section>
  );
}
