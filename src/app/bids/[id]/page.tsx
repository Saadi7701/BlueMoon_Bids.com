import { readDb } from '@/lib/db';
import BidForm from '@/components/BidForm';
import { notFound } from 'next/navigation';
import Image from 'next/image';

interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
    const { id } = await params;
    const db = await readDb();
    const article = db.articles.find(a => a.id === id);
    return {
        title: article ? `${article.title} | Bid Now` : 'Item Not Found',
    };
}

export default async function BidPage({ params }: PageProps) {
    const { id } = await params;
    const db = await readDb();
    const article = db.articles.find(a => a.id === id);

    if (!article) notFound();

    // Get bids and sort descent
    const articleBids = db.bids
        .filter(b => b.articleId === article.id)
        .sort((a, b) => b.amount - a.amount);

    const currentBid = articleBids.length > 0 ? articleBids[0].amount : article.basePrice;

    return (
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 pt-8 animate-fade-in">
            {/* Image Section */}
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden glass-card flex items-center justify-center bg-black/40">
                    {/* Fallback image if no real image */}
                    {(article.image && (article.image.startsWith('http') || article.image.startsWith('/') || article.image.startsWith('data:'))) ? (
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-contain transform hover:scale-105 transition duration-700 p-4"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-purple-900 flex items-center justify-center">
                            <span className="text-6xl">💎</span>
                        </div>
                    )}

                    <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse shadow-lg shadow-red-500/50">
                        LIVE AUCTION
                    </div>
                </div>
            </div>

            {/* Details Section */}
            <div className="flex flex-col gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">
                        {article.title}
                    </h1>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        {article.description}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
                        <p className="text-xs text-purple-300 font-bold uppercase tracking-widest mb-1">Current Highest</p>
                        <p className="text-3xl font-mono text-white font-bold">${currentBid}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-gray-500/10 border border-gray-500/20 backdrop-blur-sm">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Base Price</p>
                        <p className="text-xl font-mono text-gray-300">${article.basePrice}</p>
                    </div>
                </div>

                <BidForm articleId={article.id} currentBid={currentBid} basePrice={article.basePrice} />

                {/* History */}
                <div className="mt-8 pt-8 border-t border-white/10">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Recent Bids
                    </h3>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                        {articleBids.length === 0 ? (
                            <p className="text-gray-500 italic text-sm">No bids yet. Be the first!</p>
                        ) : (
                            articleBids.map((bid, index) => {
                                const bidder = db.users.find(u => u.id === bid.userId);
                                const isTop = index === 0;
                                return (
                                    <div key={bid.id} className={`flex justify-between items-center p-3 rounded-lg border transition hover:bg-white/5 ${isTop ? 'bg-purple-500/10 border-purple-500/30' : 'bg-transparent border-white/5'}`}>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isTop ? 'bg-yellow-400 text-black shadow-[0_0_10px_rgba(250,204,21,0.5)]' : 'bg-gray-700 text-gray-300'}`}>
                                                {index + 1}
                                            </div>
                                            <div>
                                                <p className={`text-sm font-bold ${isTop ? 'text-white' : 'text-gray-300'}`}>
                                                    {bidder ? bidder.name : 'Anonymous'}
                                                </p>
                                                <p className="text-xs text-gray-500">{new Date(bid.timestamp).toLocaleTimeString()}</p>
                                            </div>
                                        </div>
                                        <span className={`font-mono font-bold ${isTop ? 'text-yellow-400' : 'text-gray-400'}`}>
                                            ${bid.amount}
                                        </span>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
