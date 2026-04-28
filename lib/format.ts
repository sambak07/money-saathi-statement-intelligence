export const formatNu = (v: number) =>
  new Intl.NumberFormat('en-BT', { style: 'currency', currency: 'BTN', maximumFractionDigits: 2 }).format(v || 0);

export const maskAccount = (text: string) => text.replace(/(\b\d{2})\d+(\d{2}\b)/g, '$1****$2');
