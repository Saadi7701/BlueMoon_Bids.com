export default function AboutPage() {
    return (
        <div className="animate-fade-in max-w-4xl mx-auto py-12 px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                About Neon Bid
            </h1>

            <div className="glass-card p-8 mb-12 border-t-4 border-purple-500">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    Neon Bid is the premier destination for exclusive, high-concept fashion drops.
                    We bridge the gap between digital aesthetics and physical wearability, offering
                    limited-edition pieces that define the future of streetwear.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                    Our platform ensures fair, transparent, and exciting bidding experiences for
                    collectors and enthusiasts worldwide.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-card p-8 hover:border-pink-500/50 transition duration-300">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <span className="text-pink-500">📍</span> Headquarters
                    </h2>
                    <address className="text-gray-400 not-italic space-y-2">
                        <p>123 Cyberpunk Avenue</p>
                        <p>Neo Tokyo District, NT 2077</p>
                        <p>Digital Realm</p>
                    </address>
                </div>

                <div className="glass-card p-8 hover:border-blue-500/50 transition duration-300">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <span className="text-blue-500">📞</span> Contact Us
                    </h2>
                    <div className="text-gray-400 space-y-4">
                        <p className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs">✉️</span>
                            <a href="mailto:support@neonbid.com" className="hover:text-white transition">support@neonbid.com</a>
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs">📱</span>
                            <a href="tel:+15550192834" className="hover:text-white transition">+1 (555) 019-2834</a>
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-12 text-center">
                <p className="text-gray-500 text-sm">
                    Operating Hours: Mon-Fri, 09:00 - 18:00 (UTC)
                </p>
            </div>
        </div>
    );
}
