'use client';

import { useState, useEffect } from 'react';
import { BucketListItem, BucketListItemStatus } from '@/types/bucket-list';

interface EditItemModalProps {
  item: BucketListItem;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedItem: BucketListItem) => void;
}

export default function EditItemModal({ item, isOpen, onClose, onSave }: EditItemModalProps) {
  const [formData, setFormData] = useState<BucketListItem>(item);

  useEffect(() => {
    setFormData(item);
  }, [item]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-zinc-900 p-6 text-white">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Edit Bucket List Item</h2>
          <button
            onClick={onClose}
            className="text-white/60 transition-colors hover:text-white"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Add a title..."
              className="w-full rounded-lg bg-zinc-800 px-4 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="mb-2 block text-sm font-medium">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <option value={BucketListItemStatus.TODO}>TODO</option>
              <option value={BucketListItemStatus.PLANNED}>Planned</option>
              <option value={BucketListItemStatus.INPROGRESS}>In Progress</option>
              <option value={BucketListItemStatus.COMPLETED}>Completed</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description || ''}
              onChange={handleChange}
              rows={3}
              placeholder="Add a description..."
              className="w-full rounded-lg bg-zinc-800 px-4 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h3 className="font-medium">Social Links</h3>

            <div>
              <label className="mb-1 block text-sm text-white/70">TikTok Link</label>
              <input
                type="url"
                name="tiktok_link"
                value={formData.tiktok_link || ''}
                onChange={handleChange}
                placeholder="https://tiktok.com/@..."
                className="w-full rounded-lg bg-zinc-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm text-white/70">Instagram Link</label>
              <input
                type="url"
                name="instagram_link"
                value={formData.instagram_link || ''}
                onChange={handleChange}
                placeholder="https://instagram.com/p/..."
                className="w-full rounded-lg bg-zinc-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm text-white/70">YouTube Link</label>
              <input
                type="url"
                name="youtube_link"
                value={formData.youtube_link || ''}
                onChange={handleChange}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full rounded-lg bg-zinc-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="mb-2 block text-sm font-medium">Notes</label>
            <textarea
              name="notes"
              value={formData.notes || ''}
              onChange={handleChange}
              rows={3}
              placeholder="Add any notes or memories..."
              className="w-full rounded-lg bg-zinc-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-white px-6 py-3 font-semibold text-black transition-all hover:scale-105 hover:bg-white/90"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border-2 border-white/20 px-6 py-3 font-semibold transition-all hover:border-white/40"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

