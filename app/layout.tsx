import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Shahid Mahmood - Cloud & AI Engineer",
  description:
    "Cloud & Generative-AI Engineer | Full-Stack Developer | DBA. Building scalable systems, automation and AI-powered apps.",
  generator: "v0.app",
  openGraph: {
    title: "Shahid Mahmood - Cloud & AI Engineer",
    description: "Cloud & Generative-AI Engineer | Full-Stack Developer | DBA",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
