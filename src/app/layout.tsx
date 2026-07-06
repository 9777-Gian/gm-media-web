import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://gmmediapr.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GM Media | Lead-Gen Web Design & Social Media Management",
    template: "%s | GM Media",
  },
  description:
    "GM Media is a Puerto Rico-based digital agency building lead-generation websites and running social media management for local businesses and content creators worldwide. Your Growth is Our Business.",
  keywords: [
    "web design Puerto Rico",
    "social media management Puerto Rico",
    "lead generation agency",
    "small business marketing",
    "digital marketing agency",
  ],
  openGraph: {
    title: "GM Media | Your Growth is Our Business",
    description:
      "Lead-generation-focused web design and social media management for local businesses and content creators worldwide.",
    url: siteUrl,
    siteName: "GM Media",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GM Media | Your Growth is Our Business",
    description:
      "Lead-generation-focused web design and social media management for local businesses and content creators worldwide.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
