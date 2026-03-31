import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Fairway Trust",
  description: "A luxury subscription-driven web application combining golf performance tracking, charity fundraising, and a monthly draw-based reward engine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.variable} ${playfair.variable} h-full antialiased bg-stone-50 font-sans text-stone-900 selection:bg-emerald-900 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
