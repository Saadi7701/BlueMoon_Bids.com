'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const { user, logout } = useAuth();
    const pathname = usePathname();

    const handleLogout = () => {
        logout();
    };

    return (
        <>
            {/* Desktop Header */}
            <nav className="fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between p-4 bg-background/80 backdrop-blur-md border-b border-white/10">
                <Link href="/" className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                    NeonBid
                </Link>
                <div className="flex gap-6 items-center">
                    <Link href="/" className={`hover:text-purple-400 transition ${pathname === '/' ? 'text-purple-400' : 'text-gray-300'}`}>
                        Home
                    </Link>
                    <Link href="/about" className={`hover:text-purple-400 transition ${pathname === '/about' ? 'text-purple-400' : 'text-gray-300'}`}>
                        About
                    </Link>
                    <Link href="/privacy" className={`hover:text-purple-400 transition ${pathname === '/privacy' ? 'text-purple-400' : 'text-gray-300'}`}>
                        Privacy
                    </Link>
                    {user?.isAdmin && (
                        <Link href="/admin" className={`text-pink-400 font-bold hover:text-pink-300 transition ${pathname === '/admin' ? 'underline' : ''}`}>
                            Admin Panel
                        </Link>
                    )}
                    <div className="w-px h-6 bg-white/10 mx-2"></div>
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-gray-200">{user.name}</span>
                            <button
                                onClick={handleLogout}
                                className="bg-red-500/10 text-red-400 px-3 py-1 rounded-full text-sm hover:bg-red-500/20 transition border border-red-500/20"
                            >
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link href="/login" className="bg-purple-600 px-5 py-2 rounded-full font-medium hover:bg-purple-700 transition shadow-[0_0_15px_rgba(147,51,234,0.3)] hover:shadow-[0_0_25px_rgba(147,51,234,0.5)]">
                            Sign In
                        </Link>
                    )}
                </div>
            </nav>

            {/* Mobile Bottom Bar */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0f172a]/95 backdrop-blur-lg border-t border-white/10 pb-safe">
                <div className="flex justify-around items-center h-16">
                    <Link href="/" className="flex flex-col items-center gap-1 p-2">
                        <div className={`w-6 h-6 rounded-full ${pathname === '/' ? 'bg-purple-500' : 'bg-gray-600'} transition-all`} />
                        <span className={`text-xs ${pathname === '/' ? 'text-purple-400' : 'text-gray-400'}`}>Home</span>
                    </Link>

                    {user?.isAdmin && (
                        <Link href="/admin" className="flex flex-col items-center gap-1 p-2">
                            <div className={`w-6 h-6 rounded-md ${pathname === '/admin' ? 'bg-pink-500' : 'bg-gray-600'} transition-all`} />
                            <span className={`text-xs ${pathname === '/admin' ? 'text-pink-400' : 'text-gray-400'}`}>Admin</span>
                        </Link>
                    )}

                    <Link href={user ? "/profile" : "/login"} className="flex flex-col items-center gap-1 p-2">
                        <div className={`w-6 h-6 rounded-full border-2 ${pathname.includes('/login') || pathname.includes('/profile') ? 'border-purple-500 bg-purple-500/20' : 'border-gray-600'} transition-all`} />
                        <span className={`text-xs ${pathname.includes('/login') || pathname.includes('/profile') ? 'text-purple-400' : 'text-gray-400'}`}>
                            {user ? 'Profile' : 'Login'}
                        </span>
                    </Link>
                </div>
            </nav>
        </>
    );
}
