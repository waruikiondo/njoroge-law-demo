import type { Metadata } from "next";
import { Inter, Cinzel } from 'next/font/google';
import "./globals.css";

// Corporate, clean body font
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
// Classic, authoritative header font
const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' });

export const metadata: Metadata = {
  title: "Njoroge Kiarie & Company Advocates LLP",
  description: "Specialists in Banking, Securities, and Corporate Law.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="font-sans antialiased bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}