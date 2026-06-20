import { applyCategory } from './categorise';
import { maskAccount } from './format';
import { Transaction } from './types';

const cleanAmt = (v: string) => Number(v.replace(/[,\s]/g, '').replace(/Cr/i, '').trim()) || 0;

function parseDPNB(text: string): Transaction[] {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const rows = lines.filter((l) => /^\d{2}-\d{2}-\d{4}/.test(l) && !/total|opening|closing/i.test(l));
  return rows.map((line, i) => {
    const parts = line.split(/\s{2,}/);
    const date = parts[0];
    const narration = maskAccount(parts[1] || '');
    const type = (parts[2] || '').toUpperCase();
    const amount = cleanAmt(parts[3] || '0');
    const balance = cleanAmt(parts[4] || '0');
    const debit = type === 'TO' ? amount : 0;
    const credit = type === 'BY' ? amount : 0;
    return applyCategory({
      id: `dpnb-${i}`,
      date,
      narration,
      debit,
      credit,
      balance,
      direction: debit > 0 ? 'debit' : 'credit',
      institution: 'Druk PNB Bank',
      accountType: 'Savings'
    });
  });
}

function parseBOB(text: string): Transaction[] {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const rows = lines.filter((l) => /^\d{2}\/\d{2}\/\d{4}/.test(l));
  return rows.map((line, i) => {
    const parts = line.split(/\s{2,}|\t/).filter(Boolean);
    const [date, narration = '', debitRaw = '0', creditRaw = '0', balanceRaw = '0'] = parts;
    const debit = cleanAmt(debitRaw);
    const credit = cleanAmt(creditRaw);
    return applyCategory({
      id: `bob-${i}`,
      date,
      narration: maskAccount(narration),
      debit,
      credit,
      balance: cleanAmt(balanceRaw),
      direction: debit > 0 ? 'debit' : 'credit',
      institution: 'Bank of Bhutan',
      accountType: 'Current'
    });
  });
}

function parseCSV(text: string): Transaction[] {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  return lines.slice(1).map((line, i) => {
    const [date, narration, debitRaw, creditRaw, balanceRaw] = line.split(',');
    const debit = cleanAmt(debitRaw || '0');
    const credit = cleanAmt(creditRaw || '0');
    return applyCategory({
      id: `csv-${i}`,
      date,
      narration: maskAccount((narration || '').trim()),
      debit,
      credit,
      balance: cleanAmt(balanceRaw || '0'),
      direction: debit > 0 ? 'debit' : 'credit',
      institution: 'Generic institution',
      accountType: 'Generic'
    });
  });
}

function parseFallback(text: string): Transaction[] {
  const lines = text.split('\n').filter((l) => /\d{2}[\/-]\d{2}[\/-]\d{4}/.test(l));
  return lines.map((line, i) => {
    const date = (line.match(/\d{2}[\/-]\d{2}[\/-]\d{4}/) || [''])[0];
    const nums = line.match(/\d+[\d,.]*/g) || ['0'];
    const amount = cleanAmt(nums[nums.length - 2] || nums[0]);
    const balance = cleanAmt(nums[nums.length - 1] || '0');
    const narration = maskAccount(line.replace(date, '').replace(/\d+[\d,.]*/g, ' ').trim());
    return applyCategory({
      id: `txt-${i}`,
      date,
      narration,
      debit: /debit|to|dr/i.test(line) ? amount : 0,
      credit: /credit|by|cr/i.test(line) ? amount : 0,
      balance,
      direction: /debit|to|dr/i.test(line) ? 'debit' : 'credit',
      institution: 'Generic institution',
      accountType: 'Generic'
    });
  });
}

export function parseStatement(text: string, fileName: string): Transaction[] {
  const upper = text.toUpperCase();
  if (fileName.toLowerCase().endsWith('.csv')) return parseCSV(text);
  if (upper.includes('TO') && upper.includes('BY') && /\d{2}-\d{2}-\d{4}/.test(text)) return parseDPNB(text);
  if (/\d{2}\/\d{2}\/\d{4}/.test(text) && /(DEBIT|CREDIT|QR)/i.test(upper)) return parseBOB(text);
  return parseFallback(text);
}
