import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SessionProvider } from 'next-auth/react';
import type { Metadata } from 'next';


export const metadata: Metadata = {
  title: {
    default: 'Brian Timba | Project Portfolio',
    template: '%s | Project Portfolio',
  },
  description:
    'A portfolio of web development projects.',
  metadataBase: new URL('https://wdd430-portfolio-qnt7htmsb-timba5.vercel.app/'),
};

export const instant = false;

export default function RootLayout({
      children,
    }: {
      children: React.ReactNode;
    }) {
      return (
        <html lang="en">
          <body suppressHydrationWarning>
            <SessionProvider>
              <Header />
              {children}
              <Footer />
            </SessionProvider>
          </body>
        </html>
      );
}