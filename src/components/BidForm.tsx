'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { placeBid } from '@/utils/api';

interface BidFormProps {
    articleId: string;
    currentBid: number;
    basePrice: number;
}

export default function BidForm({ articleId, currentBid, basePrice }: BidFormProps) {
    const [amount, setAmount] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { user } = useAuth();
    const router = useRouter();

    const minBid = Math.max(currentBid, basePrice) + 1;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            router.push('/login');
            return;
        }

        const bidAmount = parseFloat(amount);
        if (isNaN(bidAmount) || bidAmount < minBid) {
            setError(`Bid must be at least $${minBid}`);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            await placeBid(user.id, articleId, bidAmount);
            setAmount('');
            router.refresh(); // Refresh server data
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-6 mt-8">
            <h3 className="text-xl font-bold mb-4">Place a Bid</h3>

            {!user ? (
                <div className="text-center py-4 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-gray-400 mb-2">Login to participate in this auction</p>
                    <button
                        onClick={() => router.push('/login')}
                        className="text-purple-400 hover:text-purple-300 underline font-medium"
                    >
                        Sign In Now
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-gray-400">Your Offer (USD)</label>
                        <div className="relative">
                            <span className="absolute left-3 top-3 text-gray-500">$</span>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder={`Min $${minBid}`}
                                className="input-field pl-8"
                                min={minBid}
                                step="1"
                                required
                            />
                        </div>
                        {error && <p className="text-red-400 text-sm mt-1 animate-pulse">{error}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Placing Bid...' : 'Confirm Bid'}
                    </button>

                    <p className="text-xs text-center text-gray-500 mt-2">
                        By placing a bid, you agree to our Terms of Service.
                        <br />
                        Next minimum bid: <span className="text-purple-400 font-medium">${minBid}</span>
                    </p>
                </form>
            )}
        </div>
    );
}
