import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { Nav } from '@/components/Nav';
import { ClearDataButton } from '@/components/ClearDataButton';
import { LockStatus } from '@/components/LockStatus';

export const metadata = { title: 'Money Saathi Statement Intelligence' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <main className="main-wrap">
            <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h1 className="text-xl font-semibold text-brand-700">Money Saathi — Upload. Analyse. Print. Clear.</h1>
              <div className="flex gap-2 items-center"><LockStatus /><ClearDataButton /></div>
            </header>
            <Nav />
            {children}
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
