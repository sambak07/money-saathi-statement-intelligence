'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/', 'Home'],
  ['/security-privacy', 'Security & Privacy'],
  ['/pricing', 'Pricing'],
  ['/session', 'Start PIN Session'],
  ['/upload', 'Upload Statement'],
  ['/review', 'Review Transactions'],
  ['/dashboard', 'Dashboard'],
  ['/reports', 'Reports'],
  ['/clear', 'Clear Data']
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-wrap gap-2 text-sm">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className={`rounded px-3 py-1 ${pathname === href ? 'bg-brand-700 text-white' : 'bg-white text-brand-700 border border-brand-200'}`}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
