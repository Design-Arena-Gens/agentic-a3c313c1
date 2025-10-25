import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "J.Muthukumar — UI/UX Designer | High-tech interfaces & Design Systems",
  description: "UI/UX design portfolio of J.Muthukumar — product design, motion, and accessible interfaces.",
  keywords: ["UI/UX Designer", "Product Design", "Design Systems", "Chennai", "India"],
  authors: [{ name: "J.Muthukumar" }],
  openGraph: {
    title: "J.Muthukumar — UI/UX Designer",
    description: "UI/UX design portfolio of J.Muthukumar — product design, motion, and accessible interfaces.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
