import type React from "react"
// ... existing code ...
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  // <CHANGE> Updated metadata for Christmas wishlist
  title: "Lista de Desejos de Natal",
  // description:
  //  "Create your perfect Christmas wishlist with a curated selection of gifts in haircare, clothing, mugs, makeup, and travel categories. Spread holiday joy!",
  // generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/gift.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/gift.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
