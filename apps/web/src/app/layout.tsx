import type { Metadata } from 'next';
import { Noto_Sans_JP, Nunito_Sans } from 'next/font/google';

import { AppShell } from '@/components/auth/app-shell';
import { AuthProvider } from '@/features/auth/auth-provider';

import './globals.css';
import '@/features/workspace/workspace.css';

const notoSansJp = Noto_Sans_JP({
  variable: '--font-noto-sans-jp',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false,
});

const nunitoSans = Nunito_Sans({
  variable: '--font-nunito-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KANORA — Japanese, with room to grow',
  description:
    'Build a thoughtful foundation in Japanese with clear lessons, steady practice, and cultural context.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${notoSansJp.variable} ${nunitoSans.variable}`}>
        <AuthProvider><AppShell>{children}</AppShell></AuthProvider>
      </body>
    </html>
  );
}
