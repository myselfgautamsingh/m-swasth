import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M-Swastha | Preventive Healthcare & Wellness Technology",
  description:
    "M-Swastha uses technology to empower mass market population with preventive healthcare and wellness. Samrakshan | Swasthya | Suraksha.",
  keywords: [
    "insuretech",
    "healthcare",
    "wellness",
    "preventive healthcare",
    "M-Swastha",
    "health insurance",
    "technology",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-foreground">
        {children}
      </body>
    </html>
  );
}
