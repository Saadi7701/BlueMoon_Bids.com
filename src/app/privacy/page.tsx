export default function PrivacyPage() {
    return (
        <div className="animate-fade-in max-w-4xl mx-auto py-12 px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
                Privacy Policy
            </h1>

            <div className="glass-card p-8 md:p-12 space-y-8 text-gray-300">
                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">1. Information Collection</h2>
                    <p className="leading-relaxed">
                        We collect personal information necessary to facilitate your participation in
                        auctions, such as your name, email address, and shipping details. We also collect
                        transactional data related to your bidding history.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">2. Usage of Data</h2>
                    <p className="leading-relaxed">
                        Your information is used solely for the purpose of operating the Neon Bid
                        platform, processing transactions, and providing customer support. We do not
                        sell your personal data to third parties.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">3. Security</h2>
                    <p className="leading-relaxed">
                        We implement industry-standard security measures to protect your personal and
                        financial information against unauthorized access, alteration, disclosure, or destruction.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">4. Cookies</h2>
                    <p className="leading-relaxed">
                        We use cookies to enhance your browsing experience and analyze site traffic.
                        By using our website, you consent to our use of cookies in accordance with
                        this Privacy Policy.
                    </p>
                </section>

                <div className="pt-8 border-t border-white/10 text-sm text-gray-500">
                    <p>Last Updated: February 14, 2026</p>
                    <p className="mt-2">
                        For any privacy-related inquiries, please contact:
                        <a href="mailto:privacy@neonbid.com" className="text-blue-400 hover:underline ml-1">privacy@neonbid.com</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
