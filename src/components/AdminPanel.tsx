'use client';

import { useState } from 'react';
import { Database } from '@/lib/db';
import { createArticle, loginUser } from '@/utils/api';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

interface AdminPanelProps {
    initialData: Database;
}

export default function AdminPanel({ initialData }: AdminPanelProps) {
    const [activeTab, setActiveTab] = useState<'create' | 'bids'>('create');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [basePrice, setBasePrice] = useState('');
    const [image, setImage] = useState('');
    const [loading, setLoading] = useState(false);

    // Login State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    const router = useRouter();
    const { user, login } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setLoginError('');
        try {
            const user = await loginUser(email, password);
            if (user.isAdmin) {
                login(user);
                alert('Welcome, Admin!');
            } else {
                setLoginError('This account does not have admin privileges.');
            }
        } catch (err: any) {
            setLoginError(err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createArticle(title, description, Number(basePrice), image);
            setTitle('');
            setDescription('');
            setBasePrice('');
            setImage('');
            router.refresh();
            alert('Article posted successfully!');
        } catch (err: any) {
            alert(`Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    if (!user || !user.isAdmin) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="glass-card p-8 max-w-md w-full border-t-4 border-red-500 animate-fade-in relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 animate-pulse"></div>
                    <h1 className="text-3xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Admin Portal
                    </h1>
                    {user && !user.isAdmin && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-3 rounded mb-4 text-sm text-center">
                            Logged in as {user.email} (Not Admin)
                        </div>
                    )}
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field"
                                placeholder="admin@biding.com"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-field"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        {loginError && <p className="text-red-400 text-sm text-center">{loginError}</p>}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full shadow-lg shadow-red-500/20 hover:shadow-red-500/40 bg-gradient-to-r from-red-600 to-red-800 border-none"
                        >
                            {loading ? 'Authenticating...' : 'Unlock Panel'}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    const allBids = [...initialData.bids].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <div className="animate-fade-in max-w-6xl mx-auto pb-20">
            <header className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-400 mt-2">Manage drops and monitor live auctions</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('create')}
                        className={`px-6 py-2 rounded-full font-bold transition ${activeTab === 'create' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                    >
                        + New Drop
                    </button>
                    <button
                        onClick={() => setActiveTab('bids')}
                        className={`px-6 py-2 rounded-full font-bold transition ${activeTab === 'bids' ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/30' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                    >
                        Live Bids
                    </button>
                </div>
            </header>

            {activeTab === 'create' && (
                <div className="glass-card p-8 border-t-4 border-purple-500">
                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <label className="text-sm text-gray-400 uppercase tracking-wider font-semibold mb-2 block">Item Details</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="input-field mb-4"
                                    placeholder="Item Title"
                                    required
                                />
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="input-field min-h-[120px]"
                                    placeholder="Detailed description..."
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-gray-400 uppercase tracking-wider font-semibold mb-2 block">Base Price</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-3 text-gray-400">$</span>
                                        <input
                                            type="number"
                                            value={basePrice}
                                            onChange={(e) => setBasePrice(e.target.value)}
                                            className="input-field pl-8"
                                            placeholder="0.00"
                                            min="1"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-sm text-gray-400 uppercase tracking-wider font-semibold mb-2 block">Media Assets</label>
                                <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center hover:border-purple-500 transition-colors cursor-pointer relative group bg-black/20">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    {image ? (
                                        <div className="relative h-48 w-full">
                                            <img src={image} alt="Preview" className="w-full h-full object-contain rounded-lg" />
                                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <p className="text-white font-bold">Change Image</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="py-8">
                                            <div className="w-12 h-12 rounded-full bg-gray-700 mx-auto mb-4 flex items-center justify-center text-gray-400 group-hover:bg-purple-600 group-hover:text-white transition">
                                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                            </div>
                                            <p className="text-gray-300 font-medium">Click to upload image</p>
                                            <p className="text-gray-500 text-sm mt-1">supports jpg, png (max 5mb)</p>
                                        </div>
                                    )}
                                </div>
                                <div className="mt-4">
                                    <label className="text-sm text-gray-400 uppercase tracking-wider font-semibold mb-2 block">Or Use URL</label>
                                    <input
                                        type="text"
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        className="input-field"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !image}
                                className={`btn-primary w-full py-4 text-lg shadow-xl ${!image ? 'opacity-50 cursor-not-allowed' : 'shadow-purple-600/20 hover:shadow-purple-600/40'}`}
                            >
                                {loading ? 'Publishing Drop...' : '🚀 Publish Drop'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {activeTab === 'bids' && (
                <div className="glass-card border-t-4 border-pink-500 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-black/20 text-gray-400 uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="p-6 font-semibold">Item</th>
                                    <th className="p-6 font-semibold">Bidder Details</th>
                                    <th className="p-6 font-semibold">Bid Amount</th>
                                    <th className="p-6 font-semibold">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {allBids.map(bid => {
                                    const article = initialData.articles.find(a => a.id === bid.articleId);
                                    const bidder = initialData.users.find(u => u.id === bid.userId);
                                    return (
                                        <tr key={bid.id} className="hover:bg-white/5 transition group">
                                            <td className="p-6">
                                                <div className="flex items-center gap-4">
                                                    {article?.image && (
                                                        <img src={article.image} alt="" className="w-12 h-12 rounded bg-gray-800 object-cover" />
                                                    )}
                                                    <div>
                                                        <p className="font-bold text-white group-hover:text-pink-400 transition">{article?.title || 'Unknown Item'}</p>
                                                        <p className="text-xs text-gray-500">ID: {article?.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-sm font-bold text-white shadow-inner">
                                                        {bidder?.name?.[0] || '?'}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-gray-200">{bidder?.name || 'Unknown User'}</p>
                                                        <p className="text-xs text-gray-500">{bidder?.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <span className="font-mono text-xl font-bold text-green-400 bg-green-400/10 px-3 py-1 rounded">
                                                    ${bid.amount}
                                                </span>
                                            </td>
                                            <td className="p-6">
                                                <div className="text-sm text-gray-400">
                                                    <p>{new Date(bid.timestamp).toLocaleDateString()}</p>
                                                    <p className="text-xs opacity-60">{new Date(bid.timestamp).toLocaleTimeString()}</p>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {allBids.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="p-12 text-center">
                                            <p className="text-gray-500 text-lg">No bids recorded yet.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
