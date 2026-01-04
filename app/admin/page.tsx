'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';

export default function AdminLoginPage() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        // Check if already logged in
        if (typeof window !== 'undefined' && sessionStorage.getItem('admin_auth')) {
            router.push('/admin/dashboard');
        }
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            const data = await response.json();

            if (data.success) {
                sessionStorage.setItem('admin_auth', 'true');
                router.push('/admin/dashboard');
            } else {
                setError('Incorrect password');
                setPassword('');
            }
        } catch {
            setError('Login failed');
        }
    };

    return (
        <>
            <Navigation />
            <div className="flex min-h-screen items-center justify-center bg-black px-4">
                <div className="w-full max-w-md">
                    <div className="rounded-lg bg-zinc-900 p-8 text-white">
                        <h1 className="mb-6 text-3xl font-bold">Admin Login</h1>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full rounded-lg bg-zinc-800 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                                    placeholder="Enter admin password"
                                    autoFocus
                                />
                            </div>
                            {error && (
                                <div className="rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-400">
                                    {error}
                                </div>
                            )}
                            <button
                                type="submit"
                                className="w-full rounded-lg bg-white px-6 py-3 font-semibold text-black transition-all hover:scale-105 hover:bg-white/90"
                            >
                                Login
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

