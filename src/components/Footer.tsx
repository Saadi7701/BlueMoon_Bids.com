export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/20 backdrop-blur-lg mt-auto pb-20 md:pb-0">
            <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2">
                            NeonBid
                        </h2>
                        <p className="text-gray-400 text-sm">
                            The future of digital fashion auctions.
                        </p>
                    </div>

                    {/* Socials */}
                    <div className="flex justify-center gap-6">
                        <a
                            href="#"
                            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-2xl hover:bg-gradient-to-tr hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all transform hover:scale-110 shadow-lg hover:shadow-purple-500/50"
                            aria-label="Instagram"
                        >
                            📸
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-2xl hover:bg-green-500 hover:text-white transition-all transform hover:scale-110 shadow-lg hover:shadow-green-500/50"
                            aria-label="WhatsApp"
                        >
                            💬
                        </a>
                    </div>

                    {/* Copyright */}
                    <div className="text-gray-500 text-sm md:text-right">
                        <p>&copy; {new Date().getFullYear()} NeonBid Inc.</p>
                        <div className="flex justify-center md:justify-end gap-4 mt-2">
                            <a href="/privacy" className="hover:text-white transition">Privacy</a>
                            <a href="/about" className="hover:text-white transition">About</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
