import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

// The app's three families and nothing else; roles are in globals.css.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jakarta", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["300"], variable: "--font-dm-sans", display: "swap" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-space-mono", display: "swap" });

const siteUrl = "https://finsava.com";
const siteTitle = "Finsava — AI-Powered Personal Finance";
const siteDescription =
  "AI-powered personal finance with smart budgeting, bank sync via Plaid and SimpleFin, FIRE planning, multi-currency support, investment tracking, and anomaly detection. Your money, your intelligence, your rules.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "personal finance",
    "AI budgeting",
    "smart budgeting",
    "bank sync",
    "privacy",
    "anomaly detection",
    "expense tracker",
    "financial health score",
    "savings goals",
    "ML categorization",
    "FIRE calculator",
    "debt payoff",
    "multi-currency",
    "investment tracking",
    "transfer detection",
    "net worth",
  ],
  authors: [{ name: "Finsava", url: siteUrl }],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/blog/rss.xml", title: "Finsava Blog RSS Feed" }],
    },
  },
  openGraph: {
    title: siteTitle,
    description:
      "Personal finance with AI budgeting, FIRE planning, and investment tracking. Find out how much you can safely spend in retirement, and for how long.",
    type: "website",
    siteName: "Finsava",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Finsava",
  description: siteDescription,
  url: siteUrl,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web, Docker, Windows, Linux, macOS",
  author: {
    "@type": "Organization",
    name: "Finsava",
    url: siteUrl,
  },
  offers: [
    {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free tier",
    },
    {
      "@type": "Offer",
      price: "9.99",
      priceCurrency: "USD",
      description: "Pro tier — monthly",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${dmSans.variable} ${spaceMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
