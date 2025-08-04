import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisclaimerFooter from "@/components/DisclaimerFooter";
import QueryProvider from "@/providers/QueryProvider";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "McDonald's Menu: Our Full McDonald's Food Menu | McDonald's",
  description: "Explore the full McDonald's menu with nutritional information, allergens, and ingredients. Find your favorites and order online.",
  keywords: ["McDonald's", "menu", "fast food", "burgers", "fries", "breakfast", "nutrition"],
  authors: [{ name: "McDonald's" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  icons: {
    icon: [
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon.ico', sizes: 'any' }
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    other: [
      { url: '/favicon/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ]
  },
  manifest: '/favicon/site.webmanifest',
  openGraph: {
    title: "McDonald's Menu: Our Full McDonald's Food Menu",
    description: "Explore the full McDonald's menu with nutritional information, allergens, and ingredients.",
    url: 'https://your-domain.com',
    siteName: "McDonald's Menu",
    images: [
      {
        url: '/favicon/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: "McDonald's Golden Arches",
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "McDonald's Menu: Our Full McDonald's Food Menu",
    description: "Explore the full McDonald's menu with nutritional information, allergens, and ingredients.",
    images: ['/favicon/android-chrome-512x512.png'],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <meta name="theme-color" content="#ffbc0d" />
        <meta name="msapplication-TileColor" content="#ffbc0d" />
      </head>
      <body
        className={`antialiased`}
        suppressHydrationWarning={true}
      >
        <QueryProvider>
          <Header />
          <div className="max-w-[1170px] mx-auto">
            {children}
          <DisclaimerFooter /> 
          <Footer />
          </div>
        </QueryProvider>
        <Analytics />
      </body>
    </html>
  );
}
