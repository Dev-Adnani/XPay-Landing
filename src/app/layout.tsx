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
  title: "xPay | International billing and sales ops solution | YC W24",
  description:
    "xPay is the ultimate way for Indian and SEA SaaS businesses to sell to international customers. We handle end to end billing operations for you including payments and sales tax. You can just onboard in 24 hours and go live",
  icons: {
    icon: "/j-logo.png",
  },
  openGraph: {
    url: "https://www.xpaycheckout.com/",
    type: "website",
    title: "xPay | International billing and sales ops solution | YC W24",
    description:
      "xPay is the ultimate way for Indian and SEA SaaS businesses to sell to international customers. We handle end to end billing operations for you including payments and sales tax. You can just onboard in 24 hours and go live",
    images: [
      {
        url: "https://framerusercontent.com/assets/t4iSZUIy4NE4hO3LLCMcDtAR0.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "xPay | International billing and sales ops solution | YC W24",
    description:
      "xPay is the ultimate way for Indian and SEA SaaS businesses to sell to international customers. We handle end to end billing operations for you including payments and sales tax. You can just onboard in 24 hours and go live",
    images: [
      "https://framerusercontent.com/assets/t4iSZUIy4NE4hO3LLCMcDtAR0.jpg",
    ],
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
