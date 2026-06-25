import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Orynn NutriScan',
  description: 'AI-powered meal tracking and nutritional scanning',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <body className="antialiased text-ink bg-[#e5e5ea] flex items-center justify-center min-h-screen p-4 md:p-10" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
