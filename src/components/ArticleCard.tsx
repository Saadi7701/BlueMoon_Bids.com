'use client';

import Link from 'next/link';
import { Article } from '@/lib/db';

interface ArticleCardProps {
    article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
    return (
        <Link href={`/bids/${article.id}`} className="block group">
            <div className="glass-card relative overflow-hidden h-[400px] flex flex-col justify-end p-6">
                {/* Background Image / Gradient */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{
                        backgroundImage: article.image && (article.image.startsWith('http') || article.image.startsWith('/') || article.image.startsWith('data:'))
                            ? `url(${article.image})`
                            : `linear-gradient(45deg, #1e293b, #4c1d95)`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-lg">{article.title}</h3>
                        <span className="bg-purple-600/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white border border-purple-400/30 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                            Live
                        </span>
                    </div>

                    <p className="text-gray-300 text-sm line-clamp-2 mb-4 opacity-90">{article.description}</p>

                    <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-2">
                        <div>
                            <p className="text-xs text-gray-400 uppercase tracking-widest">Current Bid</p>
                            <p className="text-xl font-bold text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">
                                ${article.currentBid || article.basePrice}
                            </p>
                        </div>
                        <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg backdrop-blur-md transition-all border border-white/10 hover:border-white/30 text-sm font-medium group-hover:bg-purple-600 group-hover:border-purple-500">
                            Place Bid →
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}
