import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import AiChat from "@/components/AiChat";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Experience - Hotel",
  description: "Timeless elegance in the heart of the city.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased overflow-x-hidden flex flex-col min-h-screen`}
        style={{
          backgroundColor: 'var(--brand-bg)',
          color: 'var(--brand-charcoal)',
          fontFamily: 'var(--brand-font-body)',
        }}
      >
        {children}
        <Footer />
        <AiChat />
      </body>
    </html>
  );
}
