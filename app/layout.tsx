import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import DisclaimerFooter from "@/components/Footer/DisclaimerFooter";
import QueryProvider from "@/providers/QueryProvider";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "McDonald's Menu: Our Full McDonald's Food Menu | McDonald's",
  description: "Explore the full McDonald's menu with nutritional information, allergens, and ingredients. Find your favorites and order online.",
  keywords: ["McDonald's", "menu", "fast food", "burgers", "fries", "breakfast", "nutrition"],
  authors: [{ name: "McDonald's" }],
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
