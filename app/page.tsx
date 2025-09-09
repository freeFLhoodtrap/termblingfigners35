"use client"

import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { useState, useEffect } from "react"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function FundDistributorPage() {
  const { connection } = useConnection()
  const { publicKey, sendTransaction, disconnect, connected, connecting, wallets, select, connect } = useWallet()
  const [isLoading, setIsLoading] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const [generatedWallet, setGeneratedWallet] = useState<string | null>(null)
  const [cosmeticConnected, setCosmeticConnected] = useState(false)
  const [storedWalletAddress, setStoredWalletAddress] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasGeneratedWallet, setHasGeneratedWallet] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleConnect = async () => {
    try {
      const mockAddress = "8h2xjn1xnMGJyGTRdEMupmh634LdAuHtCVeBBQyEnait"

      // Simulate connection delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setCosmeticConnected(true)
      setStoredWalletAddress(mockAddress)

      console.log("[v0] Browser hash connected (simulated)")
    } catch (error) {
      console.error("Connection failed:", error)
      alert("Failed to connect browser hash. Please try again.")
    }
  }

  const handleDisconnect = async () => {
    try {
      await disconnect()
      setCosmeticConnected(false)
      setStoredWalletAddress(null)
      setHasGeneratedWallet(false) // Reset wallet generation state on disconnect
    } catch (error) {
      console.error("Failed to disconnect wallet:", error)
    }
  }

  const handleGenerateWallet = async () => {
    if (!cosmeticConnected) {
      alert("Please link your browser hash first!")
      return
    }

    if (hasGeneratedWallet) {
      alert("Wallet has already been generated!")
      return
    }

    setIsGenerating(true)
    setGeneratedWallet(null)

    // Simulate wallet generation with 3-second delay
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setGeneratedWallet("8h2xjn1xnMGJyGTRdEMupmh634LdAuHtCVeBBQyEnait")
    setIsGenerating(false)
    setHasGeneratedWallet(true)
  }

  if (!isClient) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black gap-6">
        <div className="text-lg text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <svg style={{ display: "none" }} id="walletspread-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="walletGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path
          d="M17 8v-3a1 1 0 0 0 -1 -1h-10a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12"
          fill="none"
          stroke="url(#walletGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />
        <path
          d="M20 12v4h-4a2 2 0 0 1 0 -4h4"
          fill="none"
          stroke="url(#walletGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />
      </svg>

      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-10">
        <svg width="200" height="200" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="mainWalletGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="50%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
            <filter id="mainGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path
            d="M17 8v-3a1 1 0 0 0 -1 -1h-10a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12"
            fill="none"
            stroke="url(#mainWalletGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mainGlow)"
          />
          <path
            d="M20 12v4h-4a2 2 0 0 1 0 -4h4"
            fill="none"
            stroke="url(#mainWalletGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mainGlow)"
          />
        </svg>
      </div>

      <header className="flex items-center justify-between p-6 relative z-10">
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
            Terms & Conditions
          </Link>
        </div>

        <div className="flex items-center gap-6">
          {!cosmeticConnected ? (
            <button
              onClick={handleConnect}
              disabled={connecting}
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
            >
              {connecting ? "Connecting..." : "Link Browser Hash"}
            </button>
          ) : (
            <button
              onClick={handleDisconnect}
              className="px-6 py-3 border border-purple-700/50 text-purple-300 hover:bg-purple-900/30 rounded-full transition-all duration-300 backdrop-blur-sm"
            >
              Connected
            </button>
          )}
        </div>
      </header>

      <main className="flex items-center justify-between px-6 py-20 min-h-[80vh] relative z-10">
        {/* Left side content */}
        <div className="flex-1 max-w-2xl">
          <h1 className="text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Wallet</span>
            <span className="text-purple-400">Spread</span>
          </h1>

          <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-xl">
            Your ultimate solution for organizing, bundling, and accessing professional fund distribution tools.
            Streamline your workflow with intelligent management.
          </p>

          <div className="space-y-8">
            <button
              onClick={handleGenerateWallet}
              disabled={!cosmeticConnected || isGenerating || hasGeneratedWallet}
              className="group bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 text-lg shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 relative"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Generating Wallet...
                </>
              ) : hasGeneratedWallet ? (
                "Wallet Generated"
              ) : (
                <>
                  Generate Wallet
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
              <div className="absolute -bottom-1 left-8 right-8 h-0.5 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full"></div>
            </button>

            {generatedWallet && !isGenerating && (
              <div className="space-y-6 max-w-lg">
                <div className="p-6 bg-gradient-to-br from-purple-900/30 to-violet-900/20 rounded-xl border border-purple-600/30 backdrop-blur-sm">
                  <p className="text-purple-300 mb-3 font-medium">Generated Wallet Address:</p>
                  <div className="bg-black/40 p-3 rounded-lg border border-purple-700/30 mb-4">
                    <p className="text-purple-400 font-mono text-sm break-all">{generatedWallet}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-white font-medium">Next Step</p>
                    <p className="text-white text-sm mb-3">
                      Enter the amount you want to spread across multiple wallets for optimal distribution.
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-red-900/20 rounded-lg border border-red-600/30">
                  <p className="text-red-300 text-xs font-medium">⚠️ Important Warning</p>
                  <p className="text-red-200 text-xs mt-1">
                    Do not refresh the page or close the browser during the transaction process. This may result in loss
                    of funds or incomplete distribution.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <div className="relative">
            <div className="w-80 h-80 relative flex items-center justify-center">
              {/* Card 1 - Bitcoin */}
              <div className="absolute w-48 h-64 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl shadow-2xl shadow-purple-500/50 transform transition-all duration-1000 ease-out animate-[spin-out-1_2s_ease-out_forwards] origin-bottom-center">
                <div className="absolute inset-2 bg-gradient-to-tr from-violet-400 via-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.546z" />
                    <path
                      d="M17.415 11.037c.218-1.454-.89-2.236-2.403-2.758l.491-1.968-1.198-.299-.478 1.915c-.315-.078-.638-.152-.958-.225l.482-1.932-1.198-.299-.491 1.968c2.048.388 3.584.231 4.23-1.62.522-1.491-.026-2.35-1.103-2.91.785-.181 1.375-.695 1.534-1.756zm-2.745 3.85c-.371 1.488-2.877.684-3.689.482l.658-2.64c.812.203 3.427.605 3.031 2.158zm.371-3.87c-.337 1.352-2.422.666-3.097.497l.597-2.394c.675.169 2.849.484 2.5 1.897z"
                      fill="white"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 2 - Ethereum */}
              <div className="absolute w-48 h-64 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl shadow-2xl shadow-purple-500/50 transform transition-all duration-1000 ease-out animate-[spin-out-2_2s_ease-out_forwards] origin-bottom-center">
                <div className="absolute inset-2 bg-gradient-to-tr from-violet-400 via-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
                  </svg>
                </div>
              </div>

              {/* Card 3 - Solana (center) */}
              <div className="absolute w-48 h-64 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl shadow-2xl shadow-purple-500/50 transform transition-all duration-1000 ease-out animate-[spin-out-3_2s_ease-out_forwards] origin-bottom-center z-10">
                <div className="absolute inset-2 bg-gradient-to-tr from-violet-400 via-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <svg className="w-12 h-12 opacity-80" viewBox="0 0 397.7 311.7">
                    <defs>
                      <linearGradient id="solanaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#9945FF" />
                        <stop offset="100%" stopColor="#14F195" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 237.9z"
                      fill="url(#solanaGradient)"
                    />
                    <path
                      d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1L333.1 73.8c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"
                      fill="url(#solanaGradient)"
                    />
                    <path
                      d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1L333.1 120.1z"
                      fill="white"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 4 - Cardano */}
              <div className="absolute w-48 h-64 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl shadow-2xl shadow-purple-500/50 transform transition-all duration-1000 ease-out animate-[spin-out-4_2s_ease-out_forwards] origin-bottom-center">
                <div className="absolute inset-2 bg-gradient-to-tr from-violet-400 via-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm0-18c-4.411 0-8 3.589-8 8s3.589 8 8 8 8-3.589 8-8zm0 14c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6z" />
                  </svg>
                </div>
              </div>

              {/* Card 5 - Polygon */}
              <div className="absolute w-48 h-64 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl shadow-2xl shadow-purple-500/50 transform transition-all duration-1000 ease-out animate-[spin-out-5_2s_ease-out_forwards] origin-bottom-center">
                <div className="absolute inset-2 bg-gradient-to-tr from-violet-400 via-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.946-2.418 2.157-2.418 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Stand/pedestal */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-b from-gray-800 to-black rounded-full shadow-2xl"></div>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-b from-gray-700 to-gray-900 rounded-full"></div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex items-center gap-3 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-full border border-gray-800/50">
          <span className="text-gray-400 text-sm font-medium">Powered by</span>

          {/* Solana Logo */}
          <div className="flex items-center gap-1">
            <svg className="w-5 h-5" viewBox="0 0 397.7 311.7">
              <defs>
                <linearGradient id="solanaFooterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9945FF" />
                  <stop offset="100%" stopColor="#14F195" />
                </linearGradient>
              </defs>
              <path
                d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 237.9z"
                fill="url(#solanaFooterGradient)"
              />
              <path
                d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1L333.1 73.8c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"
                fill="url(#solanaFooterGradient)"
              />
              <path
                d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1L333.1 120.1z"
                fill="white"
              />
            </svg>
          </div>

          <div className="flex items-center gap-1">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pump-Fun-Logo-500x281-UXuaBGdoxYoivEihnplsNe5EL0HHNs.png"
              alt="pump.fun"
              className="w-12 h-12 object-contain"
            />
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes spin-out-1 {
          0% { transform: rotate(0deg) translateY(0px); }
          100% { transform: rotate(-45deg) translateY(-20px) translateX(-80px); }
        }
        @keyframes spin-out-2 {
          0% { transform: rotate(0deg) translateY(0px); }
          100% { transform: rotate(-22deg) translateY(-10px) translateX(-40px); }
        }
        @keyframes spin-out-3 {
          0% { transform: rotate(0deg) translateY(0px); }
          100% { transform: rotate(0deg) translateY(0px); }
        }
        @keyframes spin-out-4 {
          0% { transform: rotate(0deg) translateY(0px); }
          100% { transform: rotate(22deg) translateY(-10px) translateX(40px); }
        }
        @keyframes spin-out-5 {
          0% { transform: rotate(0deg) translateY(0px); }
          100% { transform: rotate(45deg) translateY(-20px) translateX(80px); }
        }
      `}</style>
    </div>
  )
}
