"use client"

import type React from "react"
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react"
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base"
import { clusterApiUrl } from "@solana/web3.js"
import { useMemo, useEffect, useState } from "react"

export function WalletContextProvider({ children }: { children: React.ReactNode }) {
  const network = WalletAdapterNetwork.Mainnet
  const endpoint = useMemo(() => clusterApiUrl(network), [network])

  const [wallets, setWallets] = useState<any[]>([])
  const [walletsLoaded, setWalletsLoaded] = useState(false)

  useEffect(() => {
    const loadWallets = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100))
        const { PhantomWalletAdapter } = await import("@solana/wallet-adapter-phantom")
        const phantomAdapter = new PhantomWalletAdapter()
        setWallets([phantomAdapter])
        setWalletsLoaded(true)
        console.log("[v0] Wallet adapters loaded successfully")
      } catch (error) {
        console.error("Failed to load wallet adapters:", error)
        setWallets([])
        setWalletsLoaded(true) // Still set to true to prevent infinite loading
      }
    }

    loadWallets()
  }, [])

  if (!walletsLoaded) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black gap-6">
        <div className="text-lg text-white">Loading wallet adapters...</div>
      </div>
    )
  }

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect={false}>
        {children}
      </WalletProvider>
    </ConnectionProvider>
  )
}
