"use client"

export default function TermsAndConditions() {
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
              Terms & Conditions
            </h1>
            <p className="text-gray-400 text-lg">Last updated: 12/08/2025</p>
          </div>

          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Acceptance of Terms</h2>
              <p className="mb-4">
                By accessing and using WalletSpread, you accept and agree to be bound by these terms and conditions. If
                you do not agree to these terms, please do not use our platform.
              </p>
              <p>
                These terms constitute a legally binding agreement between you and WalletSpread. Your use of our
                services indicates your acceptance of these terms and our privacy policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Service Description</h2>
              <p className="mb-4">
                WalletSpread provides cryptocurrency wallet distribution services on the Solana blockchain. Our platform
                allows users to spread funds across multiple wallets for enhanced security and distribution purposes.
              </p>
              <p>
                We facilitate wallet generation, fund distribution, and portfolio management tools. All transactions
                occur directly on the Solana blockchain and are subject to network fees and confirmation times.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">User Responsibilities</h2>
              <p className="mb-4">
                You are responsible for maintaining the security of your wallet credentials, including private keys and
                seed phrases. WalletSpread cannot recover lost or compromised wallet access.
              </p>
              <p className="mb-4">
                You must ensure compliance with all applicable laws and regulations in your jurisdiction regarding
                cryptocurrency use. You are solely responsible for any tax implications of your transactions.
              </p>
              <p>
                Users must not use our platform for illegal activities, money laundering, or any activities that violate
                applicable laws or regulations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Financial Risks</h2>
              <p className="mb-4">
                Cryptocurrency transactions are irreversible and carry inherent risks including price volatility,
                network congestion, and potential loss of funds. WalletSpread is not responsible for market fluctuations
                or blockchain network issues.
              </p>
              <p className="mb-4">
                You acknowledge that cryptocurrency investments can result in partial or total loss of funds. Never
                invest more than you can afford to lose, and consider seeking financial advice before making significant
                transactions.
              </p>
              <p>
                Network fees and transaction costs are determined by the Solana blockchain and are not controlled by
                WalletSpread. These fees are subject to change based on network conditions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Platform Availability</h2>
              <p className="mb-4">
                We strive to maintain platform availability but cannot guarantee uninterrupted service. Maintenance,
                updates, or technical issues may temporarily affect platform access.
              </p>
              <p>
                WalletSpread reserves the right to modify, suspend, or discontinue services at any time with reasonable
                notice. We are not liable for any inconvenience or losses resulting from service interruptions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Intellectual Property</h2>
              <p className="mb-4">
                All content, features, and functionality on WalletSpread are owned by us and protected by copyright,
                trademark, and other intellectual property laws. You may not reproduce or distribute our content without
                permission.
              </p>
              <p>
                You retain ownership of any data you input into our platform, but grant us necessary licenses to provide
                our services effectively.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Limitation of Liability</h2>
              <p className="mb-4">
                WalletSpread provides services on an "as is" basis without warranties of any kind. We are not liable for
                any direct, indirect, incidental, or consequential damages arising from platform use.
              </p>
              <p className="mb-4">
                Our liability is limited to the maximum extent permitted by law. We are not responsible for losses due
                to user error, network issues, or external factors beyond our control.
              </p>
              <p>
                You agree to indemnify WalletSpread against any claims, damages, or expenses arising from your use of
                our platform or violation of these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Prohibited Activities</h2>
              <p className="mb-4">
                Users may not engage in activities that could harm our platform, other users, or violate applicable
                laws. This includes attempting to hack, spam, or abuse our services.
              </p>
              <p>
                We reserve the right to suspend or terminate accounts that violate these terms or engage in suspicious
                activities. Account termination may result in loss of access to platform features.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Modifications to Terms</h2>
              <p className="mb-4">
                We may update these terms periodically to reflect changes in our services or legal requirements. Updated
                terms will be posted on our platform with the revision date.
              </p>
              <p>
                Continued use of WalletSpread after term updates constitutes acceptance of the revised terms. We
                recommend reviewing these terms regularly to stay informed of any changes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Governing Law</h2>
              <p className="mb-4">
                These terms are governed by applicable laws and regulations. Any disputes will be resolved through
                appropriate legal channels in accordance with jurisdictional requirements.
              </p>
              <p>
                If any provision of these terms is found to be unenforceable, the remaining provisions will continue to
                be valid and enforceable to the fullest extent permitted by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Contact Information</h2>
              <p>
                For questions about these terms or our services, please contact our support team through the appropriate
                channels. We are committed to addressing user concerns promptly and professionally.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
