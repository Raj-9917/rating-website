import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://www.rateme.co.in"),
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
    url: "https://www.rateme.co.in",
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
  alternates: {
    canonical: "/",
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
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-[#FBFBFA] text-[#111111] antialiased"
        style={{ fontFamily: "'SF Pro Display', 'Geist Sans', 'Helvetica Neue', 'Switzer', system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
