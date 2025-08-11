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
  title: "Julep AI Showcase - Experience AI Agents in Action",
  description: "Explore real-world AI applications built with Julep. From content generation to data analysis, discover what's possible with intelligent agents.",
  keywords: "AI agents, Julep, artificial intelligence, demos, showcase, machine learning",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Julep AI Showcase",
    description: "Experience AI agents built with Julep's powerful platform",
    url: "https://showcase.julep.ai",
    siteName: "Julep AI Showcase",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
