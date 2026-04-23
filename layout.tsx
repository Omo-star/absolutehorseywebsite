import type { Metadata } from 'next';
import './globals.css';
import { brand } from '@/lib/config';

export const metadata: Metadata = {
  title: `${brand.name} — Discord Bot App`,
  description: brand.description,
  metadataBase: new URL(brand.siteUrl),
  openGraph: {
    title: `${brand.name} — Discord Bot App`,
    description: brand.description,
    url: brand.siteUrl,
    siteName: brand.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${brand.name} — Discord Bot App`,
    description: brand.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}