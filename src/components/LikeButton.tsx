'use client';

import { useState } from 'react';

interface Props {
  contentSlug: string;
}

export default function LikeButton({ contentSlug: _contentSlug }: Props) {
  const [liked, setLiked] = useState(false);

  // TODO: wire to Supabase in Phase 2

  return (
    <button
      onClick={() => setLiked(!liked)}
      className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border transition-colors ${
        liked
          ? 'bg-red-50 border-red-300 text-red-600'
          : 'bg-white border-gray-200 text-gray-500 hover:border-red-200 hover:text-red-500'
      }`}
      aria-label={liked ? 'Unlike' : 'Like'}
    >
      <span className="text-base">{liked ? '❤️' : '🤍'}</span>
      <span>{liked ? 'Liked' : 'Like'}</span>
    </button>
  );
}
