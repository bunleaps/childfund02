import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import './globals.css';

const sans = localFont({
  src: '../public/fonts/ChildFundSans-Regular.otf',
  variable: '--font-sans',
  display: 'swap',
});
const block = localFont({
  src: '../public/fonts/ChildFundBlock-Regular.otf',
  variable: '--font-block',
  display: 'swap',
});
const heroBlock = localFont({
  src: '../public/fonts/ChildFundBlockRandom2-Regular.otf',
  variable: '--font-block-hero',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'ChildFund Cambodia',
    template: '%s | ChildFund Cambodia',
  },
  description:
    'ChildFund Cambodia partners with communities to help children and young people realise their rights.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${block.variable} ${heroBlock.variable}`}>
      <body>{children}</body>
    </html>
  );
}
