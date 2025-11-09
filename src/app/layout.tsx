import type { Metadata } from 'next';
import { Hanken_Grotesk } from 'next/font/google';
import './globals.css';

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-hanken',
});

export const metadata: Metadata = {
  title: 'Imagination - AI Image Generator',
  description: 'Create stunning images with AI in a minimal interface',
  keywords: ['AI', 'image', 'generator', 'minimal', 'imagination'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${hankenGrotesk.className} h-full antialiased bg-gray-50 text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
