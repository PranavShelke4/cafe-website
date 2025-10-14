import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Tuza Maza Cafe | Fresh Brews & Delicious Bites",
  description:
    "Welcome to Tuza Maza Cafe. Enjoy fresh brews, delicious bites, and seamless ordering via our mobile app. Order ahead and get exclusive deals.",
  keywords: ["Tuza Maza Cafe", "Cafe", "Coffee", "Pastries", "Food Delivery", "Order Ahead", "App"],
  openGraph: {
    title: "Tuza Maza Cafe",
    description: "Fresh brews, delicious bites, and seamless ordering via our app.",
    url: "https://tuza-maza-cafe.vercel.app",
    siteName: "Tuza Maza Cafe",
    images: [
      {
        url: "/cozy-cafe-interior-hero-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tuza Maza Cafe - Cozy interior",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL("https://tuza-maza-cafe.vercel.app"),
  icons: { icon: "/favicon.ico" },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} antialiased`}>
      <body className="font-sans bg-background text-foreground">
        <SiteHeader />
        <main className="min-h-screen pt-20">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
