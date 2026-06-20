const textEncoder = new TextEncoder();

export async function deriveKey(pin: string, salt: Uint8Array) {
  const baseKey = await crypto.subtle.importKey('raw', textEncoder.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function hashPin(pin: string, salt: Uint8Array) {
  const key = await crypto.subtle.importKey('raw', textEncoder.encode(pin), { name: 'PBKDF2' }, false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

export async function encryptJson(key: CryptoKey, data: unknown) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const payload = textEncoder.encode(JSON.stringify(data));
  const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, payload);
  return {
    iv: Array.from(iv),
    data: Array.from(new Uint8Array(encrypted)),
    createdAt: Date.now()
  };
}

export async function decryptJson<T>(key: CryptoKey, enc: { iv: number[]; data: number[] }): Promise<T> {
  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: new Uint8Array(enc.iv) },
    key,
    new Uint8Array(enc.data)
  );
  return JSON.parse(new TextDecoder().decode(decrypted)) as T;
}
