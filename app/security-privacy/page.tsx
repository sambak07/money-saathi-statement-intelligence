export default function SecurityPrivacyPage() {
  return <section className="card space-y-2"><h2 className="text-lg font-semibold">Security & Privacy</h2><ul className="list-disc pl-5 text-sm space-y-1"><li>All parsing and analysis runs locally in your browser.</li><li>PIN-derived AES-GCM encryption with PBKDF2 SHA-256 (600,000 iterations).</li><li>Encrypted analysis expires after 24 hours and auto-lock occurs after 5 minutes inactivity.</li><li>Sensitive data is masked and never sent to any server.</li></ul></section>;
}
