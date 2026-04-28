'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { decryptJson, deriveKey, encryptJson, hashPin } from '@/lib/crypto';
import { clearAllEncrypted, getEncrypted, setEncrypted } from '@/lib/idb';
import { AnalysisState, Transaction } from '@/lib/types';

interface Ctx {
  locked: boolean;
  attemptsLeft: number;
  setOrUnlockPin: (pin: string) => Promise<{ ok: boolean; message: string }>;
  transactions: Transaction[];
  uploadedText: string;
  saveAnalysis: (next: AnalysisState) => Promise<void>;
  clearData: () => Promise<void>;
  setTransactions: (rows: Transaction[]) => void;
}

const AppCtx = createContext<Ctx | undefined>(undefined);
const PIN_META_KEY = 'ms_pin_meta';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [key, setKey] = useState<CryptoKey | null>(null);
  const [locked, setLocked] = useState(true);
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [uploadedText, setUploadedText] = useState('');

  useEffect(() => {
    const moves = ['click', 'keydown', 'mousemove', 'scroll'];
    let timer: ReturnType<typeof setTimeout> | null = null;
    const reset = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setKey(null);
        setLocked(true);
      }, 5 * 60 * 1000);
    };
    moves.forEach((ev) => window.addEventListener(ev, reset));
    reset();
    return () => {
      moves.forEach((ev) => window.removeEventListener(ev, reset));
      if (timer) clearTimeout(timer);
    };
  }, []);

  const hydrate = async (k: CryptoKey) => {
    const enc = await getEncrypted<{ iv: number[]; data: number[]; createdAt: number }>();
    if (!enc) return;
    if (Date.now() - enc.createdAt > 24 * 60 * 60 * 1000) {
      await clearAllEncrypted();
      return;
    }
    const d = await decryptJson<AnalysisState>(k, enc);
    setTransactions(d.transactions || []);
    setUploadedText(d.uploadedText || '');
  };

  const setOrUnlockPin = async (pin: string) => {
    if (!/^\d{6}$/.test(pin)) return { ok: false, message: 'PIN must be 6 digits' };
    const stored = localStorage.getItem(PIN_META_KEY);
    if (!stored) {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const pinHash = await hashPin(pin, salt);
      localStorage.setItem(PIN_META_KEY, JSON.stringify({ salt: Array.from(salt), pinHash }));
      const k = await deriveKey(pin, salt);
      setKey(k);
      setLocked(false);
      setAttemptsLeft(5);
      return { ok: true, message: 'PIN set. Session unlocked.' };
    }
    const meta = JSON.parse(stored) as { salt: number[]; pinHash: string };
    const salt = new Uint8Array(meta.salt);
    const pinHash = await hashPin(pin, salt);
    if (pinHash !== meta.pinHash) {
      const left = attemptsLeft - 1;
      setAttemptsLeft(left);
      if (left <= 0) {
        await clearData();
        localStorage.removeItem(PIN_META_KEY);
        return { ok: false, message: 'Max attempts reached. Data cleared.' };
      }
      return { ok: false, message: `Invalid PIN. Attempts left: ${left}` };
    }
    const k = await deriveKey(pin, salt);
    setKey(k);
    setLocked(false);
    setAttemptsLeft(5);
    await hydrate(k);
    return { ok: true, message: 'Session unlocked' };
  };

  const saveAnalysis = async (next: AnalysisState) => {
    if (!key) return;
    setTransactions(next.transactions);
    setUploadedText(next.uploadedText);
    const enc = await encryptJson(key, next);
    await setEncrypted(enc);
  };

  const clearData = async () => {
    setTransactions([]);
    setUploadedText('');
    setLocked(true);
    setKey(null);
    sessionStorage.clear();
    localStorage.clear();
    await clearAllEncrypted();
  };

  const value = useMemo(() => ({ locked, attemptsLeft, setOrUnlockPin, transactions, uploadedText, saveAnalysis, clearData, setTransactions }), [locked, attemptsLeft, transactions, uploadedText]);
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('AppProvider missing');
  return ctx;
}
