// File: src/app/layout.tsx (Server Component)

import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/app/providers';
<<<<<<< HEAD
import { Geist } from 'next/font/google';

export const metadata: Metadata = {
  title: 'Conveyor HMI - Sorting System',
  description: 'Real-time HMI for Omron PLC-controlled Conveyor Sorting System',
};

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-geist',
});

=======

export const metadata: Metadata = {
  title: 'HTST HMI - Pasteurization Mini Plant',
  description: 'Real-time HMI for HTST pasteurization process monitoring and control',
};

>>>>>>> 26b1202 (second commit for the graph)
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
<<<<<<< HEAD
      <body className={"antialiased" + " " + geist.className}>
=======
      <body className="antialiased">
>>>>>>> 26b1202 (second commit for the graph)
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
