'use client';

import Link from 'next/link';
import { Play } from 'lucide-react';

export default function VideoCard({ video }) {
  return (
    <Link href={`/watch/${video.id}`}>
      <div className="group cursor-pointer rounded-lg overflow-hidden bg-gray-800 hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
        <div className="relative aspect-video overflow-hidden bg-gray-700">
          {video.thumbnail_url ? (
            <img
              src={video.thumbnail_url}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Play className="w-16 h-16 text-gray-600" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Play className="w-16 h-16 text-white" />
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white mb-1 truncate">
            {video.title}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2">
            {video.description || 'No description'}
          </p>
        </div>
      </div>
    </Link>
  );
}

