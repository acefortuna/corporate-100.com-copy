import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Corporate 100 - 100 Things To Do Before I Die A Corporate Slave!",
  description: "Follow our journey as we complete 100 incredible bucket list experiences.",
  metadataBase: new URL('https://corporate-100.com'),
  openGraph: {
    title: "Corporate 100 - 100 Things To Do Before I Die A Corporate Slave!",
    description: "Follow Ace & Joji as we complete 100 incredible bucket list experiences.",
    url: 'https://corporate-100.com',
    siteName: 'Corporate 100',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Corporate 100 - Bucket List Adventures',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Corporate 100 - 100 Things To Do Before I Die A Corporate Slave!",
    description: "Follow Ace & Joji as we complete 100 incredible bucket list experiences.",
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
