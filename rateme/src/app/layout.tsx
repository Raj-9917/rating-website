import type { Metadata, Viewport } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://rateme.ai"),
  title: {
    default: "Rateme — World-Class Customer Reviews & Digital Menus",
    template: "%s | Rateme",
  },
  description:
    "Rateme is a premium, minimal customer feedback platform. Boost Google Reviews, build beautiful menus, track analytics, and grow faster.",
  keywords: [
    "Rateme",
    "customer reviews",
    "Google reviews",
    "feedback",
    "digital menu",
    "analytics",
  ],
  authors: [{ name: "Rateme" }],
  creator: "Rateme",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rateme.ai",
    siteName: "Rateme",
    title: "Rateme — World-Class Customer Reviews",
    description:
      "Boost Google Reviews, build digital menus, and track analytics with premium minimalism.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rateme",
    description: "World-class customer reviews & digital menus.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] antialiased transition-colors duration-300"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {children}
      </body>
    </html>
  );
}
