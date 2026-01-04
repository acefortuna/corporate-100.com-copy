'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import VideoEmbed from '@/components/VideoEmbed';
import { BucketListItem, BucketListItemStatus } from '@/types/bucket-list';

export default function BucketListPage() {
  const [items, setItems] = useState<BucketListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | BucketListItemStatus>('ALL');

  useEffect(() => {
    fetchItems();
  }, []);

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

  const getStatusColor = (status: BucketListItemStatus) => {
    switch (status) {
      case BucketListItemStatus.COMPLETED:
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case BucketListItemStatus.INPROGRESS:
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case BucketListItemStatus.PLANNED:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case BucketListItemStatus.TODO:
        return 'bg-zinc-700/50 text-zinc-400 border-zinc-600';
      default:
        return 'bg-zinc-700/50 text-zinc-400 border-zinc-600';
    }
  };

  const getStatusLabel = (status: BucketListItemStatus) => {
    switch (status) {
      case BucketListItemStatus.COMPLETED:
        return 'Completed';
      case BucketListItemStatus.INPROGRESS:
        return 'In Progress';
      case BucketListItemStatus.PLANNED:
        return 'Planned';
      case BucketListItemStatus.TODO:
        return 'TODO';
      default:
        return 'TODO';
    }
  };

  const filteredItems = items.filter((item) =>
    filter === 'ALL' ? true : item.status === filter
  );

  const stats = {
    total: items.length,
    completed: items.filter((i) => i.status === BucketListItemStatus.COMPLETED).length,
    inProgress: items.filter((i) => i.status === BucketListItemStatus.INPROGRESS).length,
    planned: items.filter((i) => i.status === BucketListItemStatus.PLANNED).length,
    todo: items.filter((i) => i.status === BucketListItemStatus.TODO).length,
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <div className="flex min-h-screen items-center justify-center bg-black text-white">
          <div className="text-center">
            <div className="mb-4 text-4xl">Loading...</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-black pt-20 text-white">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-b from-zinc-900 via-zinc-950 to-black py-16 sm:py-20">
          {/* Gradient orbs for visual interest */}
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-green-500/10 blur-3xl"></div>
          <div className="absolute right-1/4 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <h1 className="mb-3 text-4xl font-bold md:text-5xl lg:text-6xl">
              Corporate 100
            </h1>
            <p className="mb-10 text-lg text-white/70 sm:text-xl">
              100 Things To Do Before I Die A Corporate Slave
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <div className="group relative overflow-hidden rounded-xl border border-green-500/20 bg-gradient-to-br from-green-500/10 to-green-500/5 p-5 backdrop-blur-sm transition-all hover:border-green-500/40 hover:shadow-lg hover:shadow-green-500/20">
                <div className="text-4xl font-bold text-green-400">{stats.completed}</div>
                <div className="mt-1 text-sm font-medium text-white/70">Completed</div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 p-5 backdrop-blur-sm transition-all hover:border-yellow-500/40 hover:shadow-lg hover:shadow-yellow-500/20">
                <div className="text-4xl font-bold text-yellow-400">{stats.inProgress}</div>
                <div className="mt-1 text-sm font-medium text-white/70">In Progress</div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-500/5 p-5 backdrop-blur-sm transition-all hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/20">
                <div className="text-4xl font-bold text-blue-400">{stats.planned}</div>
                <div className="mt-1 text-sm font-medium text-white/70">Planned</div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 backdrop-blur-sm transition-all hover:border-white/20 hover:shadow-lg hover:shadow-white/5">
                <div className="text-4xl font-bold text-white">{stats.todo}</div>
                <div className="mt-1 text-sm font-medium text-white/70">TODO</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="sticky top-16 z-40 border-b border-white/10 bg-black/90 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex gap-2 overflow-x-auto py-4 sm:gap-3 scrollbar-hide">
              {['ALL', BucketListItemStatus.COMPLETED, BucketListItemStatus.INPROGRESS, BucketListItemStatus.PLANNED, BucketListItemStatus.TODO].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status as BucketListItemStatus | 'ALL')}
                    className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${filter === status
                      ? 'bg-white text-black shadow-lg shadow-white/25 scale-105'
                      : 'bg-white/5 text-white/70 hover:bg-white/15 hover:text-white'
                      }`}
                  >
                    {status === 'ALL' ? 'All' : getStatusLabel(status as BucketListItemStatus)}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Items Grid */}
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          {filteredItems.length === 0 ? (
            <div className="py-20 text-center text-white/50">
              No items found. Add your first bucket list item!
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950/90 backdrop-blur-sm transition-all hover:border-white/30 hover:shadow-2xl hover:shadow-white/5"
                >
                  {/* Video Embed - if TikTok link exists */}
                  {item.tiktok_link && (
                    <div className="relative aspect-[9/16] w-full overflow-hidden">
                      <VideoEmbed url={item.tiktok_link} />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-5">
                    {/* Header with ID and Status */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-lg font-mono font-bold text-white/80">
                        #{item.id}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(
                          item.status
                        )}`}
                      >
                        {getStatusLabel(item.status)}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mb-2 text-xl font-bold leading-tight text-white">
                      {item.title}
                    </h3>

                    {/* Description */}
                    {item.description && (
                      <p className="mb-4 line-clamp-3 text-sm text-white/60">
                        {item.description}
                      </p>
                    )}

                    {/* Social Links */}
                    {(item.tiktok_link || item.instagram_link || item.youtube_link) && (
                      <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                        {item.tiktok_link && (
                          <a
                            href={item.tiktok_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium transition-all hover:bg-white/20 hover:scale-105"
                          >
                            <span className="text-sm">🎵</span>
                            TikTok
                          </a>
                        )}
                        {item.instagram_link && (
                          <a
                            href={item.instagram_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium transition-all hover:bg-white/20 hover:scale-105"
                          >
                            <span className="text-sm">📸</span>
                            Instagram
                          </a>
                        )}
                        {item.youtube_link && (
                          <a
                            href={item.youtube_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium transition-all hover:bg-white/20 hover:scale-105"
                          >
                            <span className="text-sm">▶️</span>
                            YouTube
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/0 transition-all group-hover:ring-white/20"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

