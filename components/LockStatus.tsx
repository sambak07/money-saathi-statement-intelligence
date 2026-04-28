'use client';
import { useApp } from '@/context/AppContext';

export function LockStatus() {
  const { locked, attemptsLeft } = useApp();
  return <div className="rounded bg-white px-3 py-2 text-xs border">Status: <b>{locked ? 'Locked' : 'Unlocked'}</b> | Attempts left: {attemptsLeft}</div>;
}
