"use client"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <span className="text-xl font-bold">
              Wallet<span className="text-purple-400">Spread</span>
            </span>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent [&:not([style*='background-clip'])]:text-white">
              Privacy Policy
            </h1>
            <p className="text-gray-400 text-lg">Last updated: 12/08/2025</p>
          </div>

          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Information We Collect</h2>
              <p className="mb-4">
                WalletSpread collects minimal information necessary to provide our wallet distribution services. We
                collect wallet addresses you connect to our platform, transaction data related to fund distribution, and
                basic usage analytics to improve our service quality.
              </p>
              <p>
                We do not store private keys, seed phrases, or any sensitive wallet credentials. All wallet interactions
                occur directly between your browser and the Solana blockchain.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">How We Use Your Information</h2>
              <p className="mb-4">
                Your information is used solely to facilitate wallet distribution services, provide transaction history,
                and improve platform functionality. We analyze usage patterns to enhance user experience and optimize
                our distribution algorithms.
              </p>
              <p>
                We never sell, rent, or share your personal information with third parties for marketing purposes. Your
                wallet data remains private and is only used for the services you explicitly request.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Data Security</h2>
              <p className="mb-4">
                We implement industry standard security measures to protect your data. All communications are encrypted
                using HTTPS, and we employ secure coding practices to prevent unauthorized access to your information.
              </p>
              <p>
                Since we operate on blockchain technology, some transaction data is inherently public on the Solana
                network. We recommend reviewing blockchain privacy implications before using our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Cookies and Tracking</h2>
              <p className="mb-4">
                We use essential cookies to maintain your session and remember your preferences. We do not use tracking
                cookies for advertising purposes or share cookie data with external parties.
              </p>
              <p>
                You can disable cookies in your browser settings, though this may limit some platform functionality. We
                respect your privacy choices and provide clear options for data management.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Third Party Services</h2>
              <p className="mb-4">
                Our platform integrates with Solana blockchain networks and wallet providers like Phantom. These
                services have their own privacy policies that govern how they handle your data.
              </p>
              <p>
                We recommend reviewing the privacy policies of any wallet providers or blockchain services you use in
                conjunction with WalletSpread to understand the complete privacy landscape.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Your Rights</h2>
              <p className="mb-4">
                You have the right to access, modify, or delete your personal information at any time. You can
                disconnect your wallet from our platform, which will remove your active session data.
              </p>
              <p>
                For data deletion requests or privacy concerns, please contact our support team. We will respond to
                legitimate requests within 30 days and provide clear information about what data we hold.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Changes to This Policy</h2>
              <p className="mb-4">
                We may update this privacy policy to reflect changes in our practices or legal requirements. We will
                notify users of significant changes through our platform or via connected wallet notifications.
              </p>
              <p>
                Continued use of WalletSpread after policy updates constitutes acceptance of the revised terms. We
                encourage periodic review of this policy to stay informed about how we protect your privacy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Contact Information</h2>
              <p>
                If you have questions about this privacy policy or our data practices, please contact us through our
                support channels. We are committed to addressing privacy concerns promptly and transparently.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
