import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sync | Live in Sync with Your Body",
  description:
    "Sync is an AI-powered cycle sync platform that helps women live more in tune with their bodies and their energy — through personalized daily guidance across food, movement, work, rest, and relationships.",
  keywords: [
    "cycle sync",
    "period tracker",
    "menstrual health",
    "women's health",
    "AI health",
    "hormonal wellness",
    "chakra",
    "energy alignment",
  ],
  openGraph: {
    title: "Sync | Live in Sync with Your Body",
    description: "An AI-powered cycle sync platform for personalized daily guidance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
