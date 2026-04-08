import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Qorvia — AI Sales Email Sequence Generator",
  description:
    "Write your entire sales email sequence in minutes with AI. Generate personalized email campaigns for Klaviyo, Bento, Mailchimp, and more.",
  keywords: ["email marketing", "AI", "sales emails", "email sequence", "Klaviyo", "Bento"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
