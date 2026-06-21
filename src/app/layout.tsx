import type { Metadata } from 'next';
import { Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import NavBar from '@/components/NavBar';

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-devanagari',
});

export const metadata: Metadata = {
  title: 'भक्ति Hub — Devotional Stories, Bhajans & Aartis',
  description: 'Bedtime stories for children, bhajans, and aartis in Hindi, English, Marathi and Sanskrit.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${notoDevanagari.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col" style={{ backgroundColor: '#FFFDF9' }}>
        <NavBar />
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
          {children}
        </main>
        <footer className="border-t border-amber-100 py-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} भक्ति Hub — Devotional content for all ages
        </footer>
      </body>
    </html>
  );
}
