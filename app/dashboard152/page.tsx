"use client"

import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { useEffect, useState } from "react"

const mockWallets = [
  {
    id: 1,
    address: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgHkv",
    balance: 0.256,
    lastTx: "2 hours ago",
    status: "active",
  },
  {
    id: 2,
    address: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
    balance: 0.238,
    lastTx: "4 hours ago",
    status: "active",
  },
  {
    id: 3,
    address: "4vJ9JU1bJJE96FWSJKvHsmmFADCg4gpZQff4P3bkLKi",
    balance: 0.251,
    lastTx: "1 hour ago",
    status: "active",
  },
  {
    id: 4,
    address: "BrDuHToKu8nF4KovejKHSTcqZF8dVP6QYCKjRoR2N2te",
    balance: 0.244,
    lastTx: "3 hours ago",
    status: "active",
  },
  {
    id: 5,
    address: "8sLbNZoA1cfnvMJLPfp98ZLAnFSYCFApfJKMbiXNLwxj",
    balance: 0.245,
    lastTx: "5 hours ago",
    status: "active",
  },
  {
    id: 6,
    address: "3NC2FJ2LaWfsSR7H2oShy6Ca8MtAZhV5b5E2RDmiWK1C",
    balance: 0.234,
    lastTx: "6 hours ago",
    status: "active",
  },
  {
    id: 7,
    address: "6dXnceUbZ3dKjVGjvvFDqfKchA2Z5zDrEiaJRuHXanVd",
    balance: 0.262,
    lastTx: "30 min ago",
    status: "active",
  },
  {
    id: 8,
    address: "2yVjuQwpwrF8N8ahPYcdpVVCdxEJYQHdqtNqvdAb7pAz",
    balance: 0.226,
    lastTx: "7 hours ago",
    status: "active",
  },
  {
    id: 9,
    address: "5KKsLVU6TcbVDK4BS6K1DGDxnh4Q4UWNUiAouHiLbFDv",
    balance: 0.259,
    lastTx: "1.5 hours ago",
    status: "active",
  },
  {
    id: 10,
    address: "7dHbWXmci3dT8UFYWyVZff6MLfxHdPLqMyrjjHvfvUiS",
    balance: 0.236,
    lastTx: "8 hours ago",
    status: "active",
  },
  {
    id: 11,
    address: "4fUUI2FddzhfHK6GgRLKJ2HuGLDd9zKuFXjYzHUoKuNt",
    balance: 0.253,
    lastTx: "2.5 hours ago",
    status: "active",
  },
  {
    id: 12,
    address: "9gF8VtYrfqLLvYnLwxjYH4sRdxfKpAzfD3cGtMjHpAuM",
    balance: 0.24,
    lastTx: "4.5 hours ago",
    status: "active",
  },
  {
    id: 13,
    address: "6hJ9KtYrfqLLvYnLwxjYH4sRdxfKpAzfD3cGtMjHpAuM",
    balance: 0.248,
    lastTx: "3.5 hours ago",
    status: "active",
  },
  {
    id: 14,
    address: "8kL2MtYrfqLLvYnLwxjYH4sRdxfKpAzfD3cGtMjHpAuM",
    balance: 0.232,
    lastTx: "5.5 hours ago",
    status: "active",
  },
  {
    id: 15,
    address: "5nP4QtYrfqLLvYnLwxjYH4sRdxfKpAzfD3cGtMjHpAuM",
    balance: 0.239,
    lastTx: "6.5 hours ago",
    status: "active",
  },
]

export default function Dashboard152Page() {
  const { connection } = useConnection()
  const { publicKey, connected, connecting, wallets, select, connect } = useWallet()
  const [expandedWallet, setExpandedWallet] = useState<number | null>(null)
  const [showCombineModal, setShowCombineModal] = useState(false)
  const [showSendAllModal, setShowSendAllModal] = useState(false)
  const [showAutoDistributeDropdown, setShowAutoDistributeDropdown] = useState(false)
  const [isClient, setIsClient] = useState(false)

  const totalBalance = mockWallets.reduce((sum, wallet) => sum + wallet.balance, 0)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black gap-6">
        <div className="text-lg text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute top-4 right-4 z-50 bg-gray-900/80 p-2 rounded text-xs text-green-400">
        Dashboard152 Loaded - Always Accessible
      </div>

      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px),
              linear-gradient(45deg, rgba(147, 51, 234, 0.05) 1px, transparent 1px),
              linear-gradient(-45deg, rgba(147, 51, 234, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px, 50px 50px, 25px 25px, 25px 25px",
          }}
        />
      </div>

      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-2xl animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 container mx-auto px-6 py-8">
        <header className="flex items-center justify-between mb-8">
          <div className="text-2xl font-bold text-white">walletspread.to</div>
          <div className="text-sm text-gray-400">Dashboard Access: Unrestricted</div>
        </header>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-white">{totalBalance.toFixed(3)} SOL</h2>
              <p className="text-gray-400">Total Balance ($748 USD)</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowCombineModal(true)}
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
              >
                Combine All
              </button>
              <button
                onClick={() => setShowSendAllModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
              >
                Send All
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowAutoDistributeDropdown(!showAutoDistributeDropdown)}
                  className="border border-gray-600 hover:border-gray-500 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2"
                >
                  Auto-Distribute
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showAutoDistributeDropdown && (
                  <div className="absolute top-full mt-2 right-0 bg-gray-800 border border-gray-700 rounded-lg shadow-lg min-w-48 z-20">
                    <button className="w-full text-left px-4 py-3 hover:bg-gray-700 text-white">Split Evenly</button>
                    <button className="w-full text-left px-4 py-3 hover:bg-gray-700 text-white">
                      Random Distribution
                    </button>
                    <button className="w-full text-left px-4 py-3 hover:bg-gray-700 text-white">
                      Weighted Distribution
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 mb-8">
          <h3 className="text-xl font-semibold text-purple-300 mb-4">
            Wallet Distribution ({mockWallets.length} wallets)
          </h3>
          {mockWallets.map((wallet) => (
            <div key={wallet.id} className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden">
              <div
                className="p-4 cursor-pointer hover:bg-gray-800/50 transition-colors"
                onClick={() => setExpandedWallet(expandedWallet === wallet.id ? null : wallet.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="font-mono text-sm text-gray-300">
                        {wallet.address.slice(0, 8)}...{wallet.address.slice(-8)}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-gray-500">Last transaction: {wallet.lastTx}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-white">{wallet.balance.toFixed(3)} SOL</div>
                    <div className="text-xs text-gray-400">${(wallet.balance * 204.25).toFixed(2)}</div>
                  </div>
                  <div className="ml-4 flex gap-2">
                    <button className="bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 px-3 py-1 rounded text-xs">
                      Send
                    </button>
                    <button className="bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 px-3 py-1 rounded text-xs">
                      Receive
                    </button>
                  </div>
                </div>
              </div>

              {expandedWallet === wallet.id && (
                <div className="border-t border-gray-700 p-4 bg-gray-800/30">
                  <h4 className="text-sm font-semibold text-purple-300 mb-3">Transaction History</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Received 2.5 SOL</span>
                      <span className="text-green-400">+2.5 SOL</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Sent 0.1 SOL</span>
                      <span className="text-red-400">-0.1 SOL</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Received 48.9 SOL</span>
                      <span className="text-green-400">+48.9 SOL</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {showCombineModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold text-white mb-4">Combine All Wallets</h3>
            <p className="text-gray-400 mb-6">
              This will consolidate all balances into one selected wallet. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCombineModal(false)}
                className="flex-1 border border-gray-600 hover:border-gray-500 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors">
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {showSendAllModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold text-white mb-4">Send All to Address</h3>
            <p className="text-gray-400 mb-4">Send funds from all wallets to a single external address.</p>
            <input
              type="text"
              placeholder="Enter destination address..."
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white mb-6"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowSendAllModal(false)}
                className="flex-1 border border-gray-600 hover:border-gray-500 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition-colors">
                Send All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
