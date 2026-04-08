import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://janbo.io"),
  title: {
    default: "janbo.io — Vibe Coding Studio from Norway",
    template: "%s | janbo.io",
  },
  description:
    "janbo.io is a Norwegian AI studio showing what's possible with Vibe Coding — building real products fast using natural language and AI.",
  keywords: ["vibe coding", "AI development", "Norwegian tech", "Next.js", "AI studio", "no-code", "low-code"],
  authors: [{ name: "janbo.io" }],
  creator: "janbo.io",
  openGraph: {
    title: "janbo.io — The future is built with words",
    description:
      "We're a Norwegian firm helping businesses build faster with AI. Vibe Coding lets you describe what you want — and AI builds it.",
    url: "https://janbo.io",
    siteName: "janbo.io",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "janbo.io — Vibe Coding Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "janbo.io — The future is built with words",
    description: "Norwegian AI studio. Vibe Coding. Build fast, build right.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        {/* No-flash theme script — runs before any paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';if(t==='light')document.documentElement.setAttribute('data-theme','light');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
