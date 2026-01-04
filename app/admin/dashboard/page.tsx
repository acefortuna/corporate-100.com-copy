'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import EditItemModal from '@/components/EditItemModal';
import { BucketListItem, BucketListItemStatus } from '@/types/bucket-list';

export default function AdminDashboard() {
    const [items, setItems] = useState<BucketListItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingItem, setEditingItem] = useState<BucketListItem | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [draggedItem, setDraggedItem] = useState<BucketListItem | null>(null);
    const router = useRouter();

    useEffect(() => {
        // Check authentication
        if (typeof window !== 'undefined' && !sessionStorage.getItem('admin_auth')) {
            router.push('/admin');
            return;
        }
        fetchItems();
    }, [router]);

    const fetchItems = async () => {
        try {
            const response = await fetch('/api/bucket-list');
            const data = await response.json();
            if (data.success) {
                setItems(data.data);
            }
        } catch (error) {
            console.error('Error fetching items:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (updatedItem: BucketListItem) => {
        try {
            const response = await fetch(`/api/bucket-list/${updatedItem.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedItem),
            });

            const data = await response.json();
            if (data.success) {
                setItems((prev) =>
                    prev.map((item) => (item.id === updatedItem.id ? data.data : item))
                );
                setEditingItem(null);
            }
        } catch (error) {
            console.error('Error updating item:', error);
        }
    };

    const handleAdd = async (newItem: BucketListItem) => {
        try {
            // Get next available ID
            const maxId = Math.max(...items.map((i) => i.id), 0);
            const itemToCreate = { ...newItem, id: maxId + 1 };

            const response = await fetch('/api/bucket-list', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(itemToCreate),
            });

            const data = await response.json();
            if (data.success) {
                setItems((prev) => [...prev, data.data].sort((a, b) => a.id - b.id));
                setShowAddModal(false);
            }
        } catch (error) {
            console.error('Error adding item:', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this item?')) return;

        try {
            const response = await fetch(`/api/bucket-list/${id}`, {
                method: 'DELETE',
            });

            const data = await response.json();
            if (data.success) {
                setItems((prev) => prev.filter((item) => item.id !== id));
            }
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    };


    const handleDragStart = (item: BucketListItem) => {
        setDraggedItem(item);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = async (targetItem: BucketListItem) => {
        if (!draggedItem || draggedItem.id === targetItem.id) {
            setDraggedItem(null);
            return;
        }

        try {
            const response = await fetch('/api/bucket-list/swap', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id1: draggedItem.id, id2: targetItem.id }),
            });

            const data = await response.json();
            if (data.success) {
                await fetchItems();
            }
        } catch (error) {
            console.error('Error swapping items:', error);
        } finally {
            setDraggedItem(null);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('admin_auth');
        router.push('/admin');
    };

    const getStatusColor = (status: BucketListItemStatus) => {
        switch (status) {
            case BucketListItemStatus.COMPLETED:
                return 'bg-green-500';
            case BucketListItemStatus.INPROGRESS:
                return 'bg-yellow-500';
            case BucketListItemStatus.PLANNED:
                return 'bg-blue-500';
            case BucketListItemStatus.TODO:
                return 'bg-zinc-600';
            default:
                return 'bg-zinc-600';
        }
    };

    if (loading) {
        return (
            <>
                <Navigation />
                <div className="flex min-h-screen items-center justify-center bg-black text-white">
                    Loading...
                </div>
            </>
        );
    }

    const stats = {
        total: items.length,
        completed: items.filter((i) => i.status === BucketListItemStatus.COMPLETED).length,
        inProgress: items.filter((i) => i.status === BucketListItemStatus.INPROGRESS).length,
        planned: items.filter((i) => i.status === BucketListItemStatus.PLANNED).length,
    };

    const emptyItem: BucketListItem = {
        id: 0,
        title: '',
        description: '',
        status: BucketListItemStatus.TODO,
    };

    return (
        <>
            <Navigation />
            <main className="min-h-screen bg-black pt-20 text-white">
                {/* Header */}
                <div className="bg-gradient-to-b from-zinc-900 to-black py-8">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="mb-2 text-3xl font-bold">Admin Dashboard</h1>
                                <p className="text-white/70">Manage your bucket list</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="rounded-lg bg-white/10 px-4 py-2 text-sm transition-colors hover:bg-white/20"
                            >
                                Logout
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                            <div className="rounded-lg bg-white/5 p-3">
                                <div className="text-2xl font-bold">{stats.total}</div>
                                <div className="text-xs text-white/60">Total</div>
                            </div>
                            <div className="rounded-lg bg-green-500/10 p-3">
                                <div className="text-2xl font-bold text-green-400">{stats.completed}</div>
                                <div className="text-xs text-white/60">Completed</div>
                            </div>
                            <div className="rounded-lg bg-yellow-500/10 p-3">
                                <div className="text-2xl font-bold text-yellow-400">{stats.inProgress}</div>
                                <div className="text-xs text-white/60">In Progress</div>
                            </div>
                            <div className="rounded-lg bg-blue-500/10 p-3">
                                <div className="text-2xl font-bold text-blue-400">{stats.planned}</div>
                                <div className="text-xs text-white/60">Planned</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add Button */}
                <div className="sticky top-16 z-40 border-b border-white/10 bg-black/80 backdrop-blur-md">
                    <div className="mx-auto max-w-7xl px-4 py-4">
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="w-full rounded-lg bg-white px-4 py-3 font-semibold text-black transition-all hover:scale-[1.02] hover:bg-white/90 md:w-auto"
                        >
                            + Add New Adventure
                        </button>
                    </div>
                </div>

                {/* Items List */}
                <div className="mx-auto max-w-7xl px-4 py-6">
                    <div className="space-y-3">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                draggable
                                onDragStart={() => handleDragStart(item)}
                                onDragOver={handleDragOver}
                                onDrop={() => handleDrop(item)}
                                className={`rounded-lg border p-4 cursor-move transition-all ${draggedItem?.id === item.id
                                    ? 'opacity-50 border-white/30 bg-zinc-800/50'
                                    : 'border-white/10 bg-zinc-900/50 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="mt-1 flex flex-col items-center gap-1">
                                        <div className="text-white/40">⋮⋮</div>
                                        <div className={`h-3 w-3 flex-shrink-0 rounded-full ${getStatusColor(item.status)}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="mb-1 flex items-center gap-2">
                                            <span className="text-xs font-mono text-white/50">#{item.id}</span>
                                            <h3 className="font-semibold">{item.title}</h3>
                                        </div>
                                        {item.description && (
                                            <p className="text-sm text-white/70">{item.description}</p>
                                        )}
                                        {/* Video Platform Indicators */}
                                        {(item.tiktok_link || item.instagram_link || item.youtube_link) && (
                                            <div className="mt-2 flex gap-1">
                                                {item.tiktok_link ? (
                                                    <span className="rounded bg-pink-500/20 px-2 py-0.5 text-xs text-pink-400" title="TikTok linked">
                                                        🎵 TT
                                                    </span>
                                                ) : (
                                                    <span className="rounded bg-zinc-700/30 px-2 py-0.5 text-xs text-zinc-600" title="No TikTok">
                                                        🎵 TT
                                                    </span>
                                                )}
                                                {item.instagram_link ? (
                                                    <span className="rounded bg-purple-500/20 px-2 py-0.5 text-xs text-purple-400" title="Instagram linked">
                                                        📸 IG
                                                    </span>
                                                ) : (
                                                    <span className="rounded bg-zinc-700/30 px-2 py-0.5 text-xs text-zinc-600" title="No Instagram">
                                                        📸 IG
                                                    </span>
                                                )}
                                                {item.youtube_link ? (
                                                    <span className="rounded bg-red-500/20 px-2 py-0.5 text-xs text-red-400" title="YouTube linked">
                                                        ▶️ YT
                                                    </span>
                                                ) : (
                                                    <span className="rounded bg-zinc-700/30 px-2 py-0.5 text-xs text-zinc-600" title="No YouTube">
                                                        ▶️ YT
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setEditingItem(item)}
                                            className="rounded bg-white/10 px-3 py-1 text-sm transition-colors hover:bg-white/20"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="rounded bg-red-500/20 px-3 py-1 text-sm text-red-400 transition-colors hover:bg-red-500/30"
                                        >
                                            Del
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Edit Modal */}
            {editingItem && (
                <EditItemModal
                    item={editingItem}
                    isOpen={!!editingItem}
                    onClose={() => setEditingItem(null)}
                    onSave={handleSave}
                />
            )}

            {/* Add Modal */}
            {showAddModal && (
                <EditItemModal
                    item={emptyItem}
                    isOpen={showAddModal}
                    onClose={() => setShowAddModal(false)}
                    onSave={handleAdd}
                />
            )}
        </>
    );
}

