import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCtaButton } from "@/components/sticky-cta-button"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: "Fozzbytechdata Solutions - Premium B2B Lead Generation",
  description:
    "Turn prospects into pipeline at scale. Get verified, targeted B2B leads powered by intelligent automation.",
  keywords: "B2B lead generation, targeted prospecting, sales acceleration, CRM leads, lead enrichment",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <StickyCtaButton />
      </body>
    </html>
  )
}
