import type React from "react";
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title:
    "Jonathan Rivera, Esq. | Family Law, Immigration & Estate Planning Attorney in Brooklyn",
  description:
    "Your trusted legal advocate in Brooklyn. Specializing in family law, immigration law, and estate planning with 15+ years of experience and 500+ cases won.",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  openGraph: {
    title: "Jonathan Rivera, Esq. - Legal Advocate",
    description:
      "Trusted legal representation for Family Law, Immigration, and Estate Planning",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
