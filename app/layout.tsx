import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { WalletContextProvider } from "./wallet-provider"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "WalletSpread", // Updated title to match brand
  description: "Professional trading tool for distributing funds across multiple wallets",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='walletGradient' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stopColor='%239945FF'/%3E%3Cstop offset='50%25' stopColor='%237C3AED'/%3E%3Cstop offset='100%25' stopColor='%236366F1'/%3E%3C/linearGradient%3E%3ClinearGradient id='spreadGradient' x1='0%25' y1='0%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' stopColor='%23A855F7'/%3E%3Cstop offset='100%25' stopColor='%23EC4899'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='18' y='20' width='28' height='20' rx='4' fill='url(%23walletGradient)' stroke='%23E879F9' strokeWidth='1'/%3E%3Cpath d='M18 24 C18 21, 20 20, 22 20 L42 20 C44 20, 46 21, 46 24' fill='none' stroke='url(%23walletGradient)' strokeWidth='2' strokeLinecap='round'/%3E%3Ccircle cx='12' cy='16' r='3' fill='url(%23spreadGradient)' opacity='0.8'/%3E%3Ccircle cx='52' cy='16' r='3' fill='url(%23spreadGradient)' opacity='0.8'/%3E%3Ccircle cx='8' cy='32' r='2.5' fill='url(%23spreadGradient)' opacity='0.7'/%3E%3Ccircle cx='56' cy='32' r='2.5' fill='url(%23spreadGradient)' opacity='0.7'/%3E%3Ccircle cx='10' cy='48' r='2' fill='url(%23spreadGradient)' opacity='0.6'/%3E%3Ccircle cx='54' cy='48' r='2' fill='url(%23spreadGradient)' opacity='0.6'/%3E%3Cpath d='M24 30 L12 20' stroke='url(%23spreadGradient)' strokeWidth='1.5' opacity='0.6' strokeLinecap='round'/%3E%3Cpath d='M40 30 L52 20' stroke='url(%23spreadGradient)' strokeWidth='1.5' opacity='0.6' strokeLinecap='round'/%3E%3Cpath d='M22 35 L10 45' stroke='url(%23spreadGradient)' strokeWidth='1.5' opacity='0.5' strokeLinecap='round'/%3E%3Cpath d='M42 35 L54 45' stroke='url(%23spreadGradient)' strokeWidth='1.5' opacity='0.5' strokeLinecap='round'/%3E%3Cellipse cx='32' cy='28' rx='8' ry='3' fill='rgba(255,255,255,0.2)'/%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <WalletContextProvider>{children}</WalletContextProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
